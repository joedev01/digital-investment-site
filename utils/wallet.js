
import { addNotification } from "@/utils/notifications";
import { addUserNotification } from "@/utils/userNotifications";

const WALLET_KEY = "wealthpoint_wallets";

// Find a user's name using their ID
function getWalletUserName(userId) {
  if (typeof window === "undefined") return "A user";

  try {
    const users = JSON.parse(
      localStorage.getItem("wealthpoint_users") || "[]"
    );

    const user = users.find((item) => item.id === userId);

    return user?.name || "A user";
  } catch (error) {
    console.error("Could not find wallet user:", error);
    return "A user";
  }
}

// Get wallet information for a particular user
export function getWalletData(userId) {
  if (typeof window === "undefined" || !userId) {
    return {
      balance: 0,
      transactions: [],
    };
  }

  const wallets = JSON.parse(
    localStorage.getItem(WALLET_KEY) || "{}"
  );

  if (!wallets[userId]) {
    wallets[userId] = {
      balance: 0,
      transactions: [],
    };

    localStorage.setItem(WALLET_KEY, JSON.stringify(wallets));
  }

  return wallets[userId];
}

// Get all users' wallets
export function getAllWallets() {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    return JSON.parse(
      localStorage.getItem(WALLET_KEY) || "{}"
    );
  } catch (error) {
    console.error("Error loading wallets:", error);
    return {};
  }
}

// Save wallet information
export function saveWalletData(userId, walletData) {
  if (typeof window === "undefined" || !userId) {
    return;
  }

  const wallets = getAllWallets();

  wallets[userId] = walletData;

  localStorage.setItem(
    WALLET_KEY,
    JSON.stringify(wallets)
  );
}

// Record a demo deposit, withdrawal, or investment payment
export function addWalletTransaction(userId, type, amount) {
  if (
    !userId ||
    !["deposit", "withdrawal", "investment"].includes(type)
  ) {
    return {
      success: false,
      message: "Invalid transaction.",
    };
  }

  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return {
      success: false,
      message: "Enter a valid amount.",
    };
  }

  const wallet = getWalletData(userId);

  // Both withdrawals and investment payments deduct wallet funds
  if (
    type !== "deposit" &&
    numericAmount > wallet.balance
  ) {
    return {
      success: false,
      message: "Insufficient wallet balance.",
    };
  }

  // Update wallet balance
  if (type === "deposit") {
    wallet.balance += numericAmount;
  } else {
    wallet.balance -= numericAmount;
  }

  // Add transaction to history
  const transaction = {
    id: crypto.randomUUID(),
    type,
    amount: numericAmount,
    status: "Successful",
    date: new Date().toISOString(),
  };

  wallet.transactions.unshift(transaction);

  saveWalletData(userId, wallet);

  const userName = getWalletUserName(userId);

  // Notify the administrator
  const adminNotificationDetails = {
    deposit: {
      title: "New Deposit Received",
      message: `${userName} deposited ₦${numericAmount.toLocaleString("en-NG")} into their wallet.`,
    },
    withdrawal: {
      title: "New Withdrawal Made",
      message: `${userName} made a withdrawal of ₦${numericAmount.toLocaleString("en-NG")}.`,
    },
    investment: {
      title: "New Investment Payment",
      message: `${userName} paid ₦${numericAmount.toLocaleString("en-NG")} for an investment.`,
    },
  };

  addNotification({
    type,
    title: adminNotificationDetails[type].title,
    message: adminNotificationDetails[type].message,
    userId,
    userName,
    amount: numericAmount,
  });

  // Notify the user
  const userNotificationDetails = {
    deposit: {
      title: "Deposit Successful",
      message: `Your wallet has been credited with ₦${numericAmount.toLocaleString("en-NG")}.`,
    },
    withdrawal: {
      title: "Withdrawal Successful",
      message: `Your withdrawal of ₦${numericAmount.toLocaleString("en-NG")} was successful.`,
    },
    investment: {
      title: "Investment Amount Deducted",
      message: `₦${numericAmount.toLocaleString("en-NG")} has been deducted from your wallet for your investment.`,
    },
  };

  addUserNotification(userId, {
    type,
    title: userNotificationDetails[type].title,
    message: userNotificationDetails[type].message,
    amount: numericAmount,
  });

  return {
    success: true,
    message: "Demo transaction completed.",
    wallet,
  };
}

// Allow an administrator to credit or debit a user's wallet
export function adminAdjustWallet(
  adminUser,
  userId,
  action,
  amount
) {
  if (!adminUser || adminUser.role !== "admin") {
    return {
      success: false,
      message: "Administrator access required.",
    };
  }

  if (!userId || !["credit", "debit"].includes(action)) {
    return {
      success: false,
      message: "Invalid wallet adjustment.",
    };
  }

  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return {
      success: false,
      message: "Enter a valid amount.",
    };
  }

  const wallet = getWalletData(userId);

  if (action === "debit" && numericAmount > wallet.balance) {
    return {
      success: false,
      message: "Insufficient wallet balance.",
    };
  }

  // Update wallet balance
  if (action === "credit") {
    wallet.balance += numericAmount;
  } else {
    wallet.balance -= numericAmount;
  }

  // Record the administrator adjustment
  const transaction = {
    id: crypto.randomUUID(),
    type: action === "credit" ? "admin_credit" : "admin_debit",
    amount: numericAmount,
    status: "Successful",
    source: "admin",
    adminEmail: adminUser.email,
    note: action === "credit"
      ? "Wallet credited by administrator"
      : "Wallet debited by administrator",
    date: new Date().toISOString(),
  };

  wallet.transactions.unshift(transaction);

  saveWalletData(userId, wallet);

  const userName = getWalletUserName(userId);

  // Notify the administrator
  addNotification({
    type: transaction.type,
    title: action === "credit"
      ? "Administrator Wallet Credit"
      : "Administrator Wallet Debit",
    message: `You ${action === "credit" ? "credited" : "debited"} ₦${numericAmount.toLocaleString("en-NG")} ${action === "credit" ? "to" : "from"} ${userName}'s wallet.`,
    userId,
    userName,
    amount: numericAmount,
  });

  // Notify the affected user
  addUserNotification(userId, {
    type: transaction.type,
    title: action === "credit"
      ? "Wallet Credited by Admin"
      : "Wallet Debit by Admin",
    message: action === "credit"
      ? `The administrator has credited ₦${numericAmount.toLocaleString("en-NG")} to your wallet.`
      : `The administrator has debited ₦${numericAmount.toLocaleString("en-NG")} from your wallet.`,
    amount: numericAmount,
  });

  return {
    success: true,
    message: action === "credit"
      ? "User wallet credited successfully."
      : "User wallet debited successfully.",
    wallet,
  };
}
