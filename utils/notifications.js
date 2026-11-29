
const NOTIFICATIONS_KEY = "wealthpoint_admin_notifications";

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

// Get all administrator notifications
export function getNotifications() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    return JSON.parse(
      localStorage.getItem(NOTIFICATIONS_KEY) || "[]"
    );
  } catch (error) {
    console.error("Could not load notifications:", error);
    return [];
  }
}

// Create a new administrator notification
export function addNotification(notificationData) {
  if (typeof window === "undefined") {
    return {
      success: false,
      message: "Notification storage is unavailable.",
    };
  }

  if (!notificationData || !notificationData.title) {
    return {
      success: false,
      message: "Invalid notification information.",
    };
  }

  const notifications = getNotifications();

  const notification = {
    id: generateId(),
    type: notificationData.type || "general",
    title: notificationData.title,
    message: notificationData.message || "",
    userId: notificationData.userId || "",
    userName: notificationData.userName || "",
    amount: Number(notificationData.amount) || 0,
    read: false,
    date: new Date().toISOString(),
  };

  notifications.unshift(notification);

  localStorage.setItem(
    NOTIFICATIONS_KEY,
    JSON.stringify(notifications)
  );

  return {
    success: true,
    notification,
  };
}

// Get the number of unread notifications
export function getUnreadNotificationCount() {
  return getNotifications().filter(
    (notification) => !notification.read
  ).length;
}

// Mark one notification as read
export function markNotificationAsRead(notificationId) {
  if (typeof window === "undefined" || !notificationId) {
    return false;
  }

  const notifications = getNotifications();

  const updatedNotifications = notifications.map(
    (notification) =>
      notification.id === notificationId
        ? { ...notification, read: true }
        : notification
  );

  localStorage.setItem(
    NOTIFICATIONS_KEY,
    JSON.stringify(updatedNotifications)
  );

  return true;
}

// Mark all notifications as read
export function markAllNotificationsAsRead() {
  if (typeof window === "undefined") {
    return false;
  }

  const notifications = getNotifications();

  const updatedNotifications = notifications.map(
    (notification) => ({
      ...notification,
      read: true,
    })
  );

  localStorage.setItem(
    NOTIFICATIONS_KEY,
    JSON.stringify(updatedNotifications)
  );

  return true;
}

// Delete one notification
export function deleteNotification(notificationId) {
  if (typeof window === "undefined" || !notificationId) {
    return false;
  }

  const notifications = getNotifications();

  const updatedNotifications = notifications.filter(
    (notification) => notification.id !== notificationId
  );

  localStorage.setItem(
    NOTIFICATIONS_KEY,
    JSON.stringify(updatedNotifications)
  );

  return true;
}

// Delete all notifications
export function clearNotifications() {
  if (typeof window === "undefined") {
    return false;
  }

  localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify([]));

  return true;
}
