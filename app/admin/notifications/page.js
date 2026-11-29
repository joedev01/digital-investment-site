
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  ArrowLeft,
  RefreshCw,
  Wallet,
  TrendingUp,
  UserPlus,
  CircleDollarSign,
  Clock,
} from "lucide-react";

import { getCurrentUser, logoutUser } from "@/utils/auth";

import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  clearNotifications,
} from "@/utils/notifications";

export default function AdminNotificationsPage() {
  const router = useRouter();

  const [notifications, setNotifications] = useState([]);
  const [admin, setAdmin] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser || currentUser.role !== "admin") {
      router.replace("/login");
      return;
    }

    setAdmin(currentUser);
    setNotifications(getNotifications());
  }, [router]);

  function refreshNotifications() {
    setNotifications(getNotifications());
  }

  function handleMarkAsRead(id) {
    markNotificationAsRead(id);
    refreshNotifications();
  }

  function handleMarkAllAsRead() {
    markAllNotificationsAsRead();
    refreshNotifications();
  }

  function handleDelete(id) {
    deleteNotification(id);
    refreshNotifications();
  }

  function handleClearAll() {
    if (!window.confirm("Are you sure you want to delete all notifications?")) {
      return;
    }

    clearNotifications();
    refreshNotifications();
  }

  function handleLogout() {
    logoutUser();
    router.replace("/login");
  }

  function getNotificationIcon(type) {
    switch (type) {
      case "registration":
        return <UserPlus size={20} />;

      case "deposit":
      case "withdrawal":
      case "admin_credit":
      case "admin_debit":
        return <Wallet size={20} />;

      case "investment":
      case "investment_completed":
        return <TrendingUp size={20} />;

      default:
        return <Bell size={20} />;
    }
  }

  function getNotificationColor(type) {
    switch (type) {
      case "deposit":
      case "admin_credit":
        return "bg-green-100 text-green-700";

      case "withdrawal":
      case "admin_debit":
        return "bg-red-100 text-red-700";

      case "registration":
        return "bg-blue-100 text-blue-700";

      case "investment":
      case "investment_completed":
        return "bg-purple-100 text-purple-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  function formatDate(date) {
    return new Date(date).toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (filter === "unread") return !notification.read;
      if (filter === "read") return notification.read;
      return true;
    }
  );

  if (!admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950 text-white">
        Loading notifications...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-gray-900 px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              WealthPoint Notifications
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Welcome, {admin.name || "Administrator"}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => router.push("/admin/dashboard")}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:bg-white/10"
            >
              <ArrowLeft size={16} />
              Dashboard
            </button>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        {/* Summary cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-gray-900 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Total Notifications</p>
              <Bell className="text-blue-400" />
            </div>
            <p className="mt-4 text-3xl font-bold">
              {notifications.length}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-gray-900 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Unread Notifications</p>
              <Clock className="text-yellow-400" />
            </div>
            <p className="mt-4 text-3xl font-bold">
              {unreadCount}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-gray-900 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">Read Notifications</p>
              <CheckCheck className="text-green-400" />
            </div>
            <p className="mt-4 text-3xl font-bold">
              {notifications.length - unreadCount}
            </p>
          </div>
        </div>

        {/* Notification controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              All Notifications
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              Stay updated on activities across WealthPoint.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={refreshNotifications}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/10"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCheck size={16} />
              Mark all read
            </button>

            <button
              onClick={handleClearAll}
              disabled={notifications.length === 0}
              className="flex items-center gap-2 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={16} />
              Clear all
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { value: "all", label: "All" },
            { value: "unread", label: "Unread" },
            { value: "read", label: "Read" },
          ].map((item) => (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
                filter === item.value
                  ? "bg-blue-600 text-white"
                  : "border border-white/10 bg-gray-900 text-gray-400 hover:bg-gray-800"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Notification list */}
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-gray-900 px-6 py-16 text-center">
              <Bell
                size={42}
                className="mx-auto mb-4 text-gray-500"
              />
              <h3 className="text-lg font-semibold">
                No notifications found
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                New activity notifications will appear here.
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`rounded-2xl border p-5 transition md:p-6 ${
                  notification.read
                    ? "border-white/10 bg-gray-900"
                    : "border-blue-500/40 bg-blue-950/30"
                }`}
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${getNotificationColor(
                      notification.type
                    )}`}
                  >
                    {getNotificationIcon(notification.type)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">
                        {notification.title}
                      </h3>

                      {!notification.read && (
                        <span className="rounded-full bg-blue-500/20 px-2 py-1 text-xs font-semibold text-blue-300">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-6 text-gray-300">
                      {notification.message}
                    </p>

                    {notification.userName && (
                      <p className="mt-2 text-xs text-gray-400">
                        User: {notification.userName}
                      </p>
                    )}

                    {notification.amount > 0 && (
                      <p className="mt-1 text-sm font-semibold text-green-400">
                        ₦{Number(notification.amount).toLocaleString("en-NG")}
                      </p>
                    )}

                    <p className="mt-3 text-xs text-gray-500">
                      {formatDate(notification.date)}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    {!notification.read && (
                      <button
                        onClick={() => handleMarkAsRead(notification.id)}
                        title="Mark as read"
                        className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/10"
                      >
                        <Check size={16} />
                        Read
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(notification.id)}
                      title="Delete notification"
                      className="flex items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
