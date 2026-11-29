
const USER_NOTIFICATIONS_KEY = "wealthpoint_user_notifications";

// Generate a unique notification ID
function generateId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// Get notifications belonging to one user
export function getUserNotifications(userId) {
  if (typeof window === "undefined" || !userId) {
    return [];
  }

  try {
    const notifications = JSON.parse(
      localStorage.getItem(USER_NOTIFICATIONS_KEY) || "[]"
    );

    return notifications.filter(
      (notification) => notification.userId === userId
    );
  } catch (error) {
    console.error("Could not load user notifications:", error);
    return [];
  }
}

// Add a notification for a specific user
export function addUserNotification(userId, notificationData) {
  if (
    typeof window === "undefined" ||
    !userId ||
    !notificationData ||
    !notificationData.title
  ) {
    return {
      success: false,
      message: "Invalid notification information.",
    };
  }

  try {
    const notifications = JSON.parse(
      localStorage.getItem(USER_NOTIFICATIONS_KEY) || "[]"
    );

    const notification = {
      id: generateId(),
      userId,
      type: notificationData.type || "general",
      title: notificationData.title,
      message: notificationData.message || "",
      amount: Number(notificationData.amount) || 0,
      read: false,
      date: new Date().toISOString(),
    };

    notifications.unshift(notification);

    localStorage.setItem(
      USER_NOTIFICATIONS_KEY,
      JSON.stringify(notifications)
    );

    return {
      success: true,
      notification,
    };
  } catch (error) {
    console.error("Could not save user notification:", error);

    return {
      success: false,
      message: "Could not save notification.",
    };
  }
}

// Get unread notification count
export function getUnreadUserNotificationCount(userId) {
  return getUserNotifications(userId).filter(
    (notification) => !notification.read
  ).length;
}

// Mark one user's notification as read
export function markUserNotificationAsRead(notificationId, userId) {
  if (typeof window === "undefined" || !notificationId || !userId) {
    return false;
  }

  const notifications = getUserNotificationsFromStorage();

  const updatedNotifications = notifications.map((notification) =>
    notification.id === notificationId &&
    notification.userId === userId
      ? { ...notification, read: true }
      : notification
  );

  localStorage.setItem(
    USER_NOTIFICATIONS_KEY,
    JSON.stringify(updatedNotifications)
  );

  return true;
}

// Mark all notifications belonging to one user as read
export function markAllUserNotificationsAsRead(userId) {
  if (typeof window === "undefined" || !userId) {
    return false;
  }

  const notifications = getUserNotificationsFromStorage();

  const updatedNotifications = notifications.map((notification) =>
    notification.userId === userId
      ? { ...notification, read: true }
      : notification
  );

  localStorage.setItem(
    USER_NOTIFICATIONS_KEY,
    JSON.stringify(updatedNotifications)
  );

  return true;
}

// Delete one notification belonging to one user
export function deleteUserNotification(notificationId, userId) {
  if (typeof window === "undefined" || !notificationId || !userId) {
    return false;
  }

  const notifications = getUserNotificationsFromStorage();

  const updatedNotifications = notifications.filter(
    (notification) =>
      !(
        notification.id === notificationId &&
        notification.userId === userId
      )
  );

  localStorage.setItem(
    USER_NOTIFICATIONS_KEY,
    JSON.stringify(updatedNotifications)
  );

  return true;
}

// Clear notifications belonging to one user only
export function clearUserNotifications(userId) {
  if (typeof window === "undefined" || !userId) {
    return false;
  }

  const notifications = getUserNotificationsFromStorage();

  const updatedNotifications = notifications.filter(
    (notification) => notification.userId !== userId
  );

  localStorage.setItem(
    USER_NOTIFICATIONS_KEY,
    JSON.stringify(updatedNotifications)
  );

  return true;
}

// Internal helper to get all stored notifications
function getUserNotificationsFromStorage() {
  try {
    return JSON.parse(
      localStorage.getItem(USER_NOTIFICATIONS_KEY) || "[]"
    );
  } catch (error) {
    console.error("Could not read notification storage:", error);
    return [];
  }
}
