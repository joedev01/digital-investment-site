
// ==========================================
// WEALTHPOINT AUTHENTICATION UTILITIES
// ==========================================

import { addNotification } from "@/utils/notifications";

// Demo admin credentials.
// These are for local development only.
// Never use hardcoded admin credentials in production.

export const ADMIN_EMAIL = "admin@wealthpoint.com";
export const ADMIN_PASSWORD = "Admin123!";

const USERS_KEY = "wealthpoint_users";
const SESSION_KEY = "wealthpoint_session";

// ==========================================
// GET ALL REGISTERED USERS
// ==========================================

export function getUsers() {
  if (typeof window === "undefined") return [];

  try {
    const storedUsers = localStorage.getItem(USERS_KEY);
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    const updatedUsers = users.map((user) => ({
      ...user,
      status: user.status || "Active",
    }));

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify(updatedUsers)
    );

    return updatedUsers;
  } catch (error) {
    console.error("Error loading users:", error);
    return [];
  }
}

// ==========================================
// REGISTER A NEW USER
// ==========================================

export function registerUser(userData) {
  if (typeof window === "undefined") {
    return {
      success: false,
      message: "Registration is unavailable.",
    };
  }

  const users = getUsers();

  const email = userData.email.trim().toLowerCase();

  const existingUser = users.find(
    (user) => user.email === email
  );

  if (existingUser) {
    return {
      success: false,
      message: "An account with this email already exists.",
    };
  }

  const newUser = {
    id: crypto.randomUUID(),
    name: userData.name.trim(),
    email,
    password: userData.password,
    role: "user",
    status: "Active",
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );

  // Automatically notify the administrator.
  addNotification({
    type: "registration",
    title: "New User Registration",
    message: `${newUser.name} has created a WealthPoint account.`,
    userId: newUser.id,
    userName: newUser.name,
  });

  const sessionUser = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
    status: newUser.status,
  };

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify(sessionUser)
  );

  return {
    success: true,
    user: newUser,
  };
}

// ==========================================
// LOGIN USER OR ADMIN
// ==========================================

export function loginUser(email, password) {
  if (typeof window === "undefined") {
    return {
      success: false,
      message: "Login is unavailable.",
    };
  }

  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail === ADMIN_EMAIL &&
    password === ADMIN_PASSWORD
  ) {
    const admin = {
      id: "wealthpoint-admin",
      name: "Administrator",
      email: ADMIN_EMAIL,
      role: "admin",
    };

    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify(admin)
    );

    return {
      success: true,
      user: admin,
    };
  }

  const users = getUsers();

  const user = users.find(
    (account) =>
      account.email === normalizedEmail &&
      account.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid email address or password.",
    };
  }

  if (user.status === "Suspended") {
    return {
      success: false,
      message: "Your account has been suspended. Please contact the administrator.",
    };
  }

  const sessionUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
  };

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify(sessionUser)
  );

  return {
    success: true,
    user: sessionUser,
  };
}

// ==========================================
// GET CURRENTLY LOGGED-IN USER
// ==========================================

export function getCurrentUser() {
  if (typeof window === "undefined") return null;

  try {
    const storedSession = localStorage.getItem(SESSION_KEY);

    if (!storedSession) return null;

    const session = JSON.parse(storedSession);

    if (session.role === "admin") {
      return session;
    }

    const users = getUsers();

    const currentAccount = users.find(
      (user) => user.id === session.id
    );

    if (
      !currentAccount ||
      currentAccount.status === "Suspended"
    ) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }

    return {
      id: currentAccount.id,
      name: currentAccount.name,
      email: currentAccount.email,
      role: currentAccount.role,
      status: currentAccount.status,
    };
  } catch (error) {
    console.error("Error checking current user:", error);
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

// ==========================================
// UPDATE USER ACCOUNT STATUS
// ==========================================

export function updateUserStatus(userId, newStatus) {
  if (typeof window === "undefined") {
    return {
      success: false,
      message: "Account storage is unavailable.",
    };
  }

  if (!["Active", "Suspended"].includes(newStatus)) {
    return {
      success: false,
      message: "Invalid account status.",
    };
  }

  const users = getUsers();

  const userIndex = users.findIndex(
    (user) => user.id === userId
  );

  if (userIndex === -1) {
    return {
      success: false,
      message: "User account not found.",
    };
  }

  if (users[userIndex].role === "admin") {
    return {
      success: false,
      message: "Administrator accounts cannot be changed here.",
    };
  }

  users[userIndex] = {
    ...users[userIndex],
    status: newStatus,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );

  return {
    success: true,
    message: `Account ${newStatus.toLowerCase()} successfully.`,
    user: users[userIndex],
  };
}

// ==========================================
// LOG OUT
// ==========================================

export function logoutUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}
