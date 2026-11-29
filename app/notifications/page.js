
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  CheckCheck,
  Trash2,
  ArrowLeft,
  Wallet,
  TrendingUp,
  CheckCircle,
  Info,
  RefreshCw,
} from "lucide-react";

import { getCurrentUser } from "@/utils/auth";

import {
  getUserNotifications,
  getUnreadUserNotificationCount,
  markUserNotificationAsRead,
  markAllUserNotificationsAsRead,
  deleteUserNotification,
  clearUserNotifications,
} from "@/utils/userNotifications";

export default function UserNotificationsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  // Load notifications belonging to the logged-in user
  function loadNotifications(userId) {
    const userNotifications = getUserNotifications(userId);

    setNotifications(userNotifications);
    setLoading(false);
  }

  // Check the logged-in user
  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    if (currentUser.role === "admin") {
      router.replace("/admin/dashboard");
      return;
    }

    setUser(currentUser);
    loadNotifications(currentUser.id);
  }, [router]);

  // Mark one notification as read
  function handleMarkAsRead(notificationId) {
    if (!user) return;

    markUserNotificationAsRead(notificationId, user.id);
    loadNotifications(user.id);
  }

  // Mark all notifications as read
  function handleMarkAllAsRead() {
    if (!user) return;

    markAllUserNotificationsAsRead(user.id);
    loadNotifications(user.id);
  }

  // Delete one notification
  function handleDelete(notificationId) {
    if (!user) return;

    deleteUserNotification(notificationId, user.id);
    loadNotifications(user.id);
  }

  // Clear all notifications
  function handleClearAll() {
    if (!user) return;

    if (
      !window.confirm(
        "Are you sure you want to delete all your notifications?"
      )
    ) {
      return;
    }

    clearUserNotifications(user.id);
    loadNotifications(user.id);
  }

  // Choose an icon based on notification type
  function getNotificationIcon(type) {
    switch (type) {
      case "deposit":
      case "admin_credit":
        return <Wallet size={20} className="text-green-400" />;

      case "withdrawal":
      case "admin_debit":
        return <Wallet size={20} className="text-orange-400" />;

      case "investment":
        return <TrendingUp size={20} className="text-blue-400" />;

      case "investment_completed":
        return <CheckCircle size={20} className="text-green-400" />;

      default:
        return <Info size={20} className="text-purple-400" />;
    }
  }

  const unreadCount = getUnreadUserNotificationCount(
    user?.id
  );

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (filter === "unread") return !notification.read;
      if (filter === "read") return notification.read;
      return true;
    }
  );

  if (!user || loading) {
    return (
      <div className="min-h-screen bg-[#080d1a] flex items-center justify-center text-white">
        Loading notifications...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080d1a] text-white p-4 md:p-8">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

          <div>
            <button
              onClick={() => router.push("/dashboard")}
              className="flex items-center gap-2 text-gray-400 hover:text-white mb-4 transition"
            >
              <ArrowLeft size={18} />
              Back to Dashboard
            </button>

            <div className="flex items-center gap-3">
              <div className="bg-blue-500/10 p-3 rounded-xl">
                <Bell size={28} className="text-blue-400" />
              </div>

              <div>
                <h1 className="text-2xl md:text-3xl font-bold">
                  Notifications
                </h1>

                <p className="text-gray-400 text-sm mt-1">
                  Stay updated with your WealthPoint account.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={() => loadNotifications(user.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#172033] hover:bg-[#202c43] transition"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <CheckCheck size={16} />
              Mark all read
            </button>

            <button
              onClick={handleClearAll}
              disabled={notifications.length === 0}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600/10 text-red-400 hover:bg-red-600/20 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <Trash2 size={16} />
              Clear all
            </button>

          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Total Notifications</p>
            <h2 className="text-3xl font-bold mt-2">
              {notifications.length}
            </h2>
          </div>

          <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Unread</p>
            <h2 className="text-3xl font-bold text-blue-400 mt-2">
              {unreadCount}
            </h2>
          </div>

          <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Read</p>
            <h2 className="text-3xl font-bold text-green-400 mt-2">
              {notifications.length - unreadCount}
            </h2>
          </div>

        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">

          {[
            { id: "all", label: "All Notifications" },
            { id: "unread", label: "Unread" },
            { id: "read", label: "Read" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
                filter === item.id
                  ? "bg-blue-600 text-white"
                  : "bg-[#172033] text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}

        </div>

        {/* Notification List */}
        <div className="space-y-4">

          {filteredNotifications.length === 0 ? (

            <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-12 text-center">

              <Bell
                size={42}
                className="mx-auto text-gray-600 mb-4"
              />

              <h3 className="text-lg font-semibold">
                No notifications found
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                {filter === "unread"
                  ? "You're all caught up!"
                  : "Your notifications will appear here."}
              </p>

            </div>

          ) : (

            filteredNotifications.map((notification) => (

              <div
                key={notification.id}
                className={`bg-[#111a2d] border rounded-xl p-5 transition ${
                  notification.read
                    ? "border-gray-800"
                    : "border-blue-500/40 bg-blue-500/[0.04]"
                }`}
              >

                <div className="flex flex-col sm:flex-row sm:items-start gap-4">

                  <div className="bg-[#1b2940] p-3 rounded-xl w-fit">
                    {getNotificationIcon(notification.type)}
                  </div>

                  <div className="flex-1 min-w-0">

                    <div className="flex flex-wrap items-center gap-2 mb-2">

                      <h3 className="font-semibold text-white">
                        {notification.title}
                      </h3>

                      {!notification.read && (
                        <span className="bg-blue-500/15 text-blue-400 text-xs px-2 py-1 rounded-full">
                          New
                        </span>
                      )}

                    </div>

                    <p className="text-gray-400 text-sm leading-6">
                      {notification.message}
                    </p>

                    {notification.amount > 0 && (
                      <p className="text-blue-400 text-sm font-semibold mt-2">
                        ₦{Number(notification.amount).toLocaleString("en-NG")}
                      </p>
                    )}

                    <p className="text-gray-500 text-xs mt-3">
                      {new Date(notification.date).toLocaleString("en-NG", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>

                  </div>

                  <div className="flex items-center gap-3 sm:flex-col sm:items-end">

                    {!notification.read && (
                      <button
                        onClick={() =>
                          handleMarkAsRead(notification.id)
                        }
                        className="text-blue-400 hover:text-blue-300 text-sm transition"
                      >
                        Mark as read
                      </button>
                    )}

                    <button
                      onClick={() =>
                        handleDelete(notification.id)
                      }
                      className="text-gray-500 hover:text-red-400 transition"
                      title="Delete notification"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </div>

              </div>

            ))

          )}

        </div>

      </div>
    </div>
  );
}
