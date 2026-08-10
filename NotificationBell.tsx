import { useEffect, useState } from "react";
import { Bell, Trash2, CheckCheck } from "lucide-react";

interface Notification {
  id: number;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
  loadNotifications();

  const interval = setInterval(() => {
    loadNotifications();
  }, 1000); // every 1 second

  return () => clearInterval(interval);
}, []);

  const loadNotifications = () => {
    const data = localStorage.getItem("notifications");

    if (data) {
      setNotifications(JSON.parse(data));
    } else {
      setNotifications([]);
    }
  };

  const saveNotifications = (data: Notification[]) => {
    setNotifications(data);
    localStorage.setItem("notifications", JSON.stringify(data));
  };

  const markAsRead = (id: number) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, isRead: true } : n
    );

    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((n) => ({
      ...n,
      isRead: true,
    }));

    saveNotifications(updated);
  };

  const deleteNotification = (id: number) => {
    const updated = notifications.filter((n) => n.id !== id);

    saveNotifications(updated);
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="notification-wrapper">
      <button
        className="notification-btn"
        onClick={() => {
          setOpen(!open);
          loadNotifications();
        }}
      >
        <Bell size={22} />

        {unreadCount > 0 && (
          <span className="notification-count">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h4>Notifications</h4>

            {notifications.length > 0 && (
              <button
                className="mark-all-btn"
                onClick={markAllAsRead}
              >
                <CheckCheck size={16} />
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <p>No Notifications</p>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={
                  notification.isRead
                    ? "notification-item"
                    : "notification-item unread"
                }
              >
                <div
                  className="notification-content"
                  onClick={() => markAsRead(notification.id)}
                >
                  <p>{notification.message}</p>
                  <small>{notification.createdAt}</small>
                </div>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteNotification(notification.id)
                  }
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}