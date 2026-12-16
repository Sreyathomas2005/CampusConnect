
import { useEffect, useState } from "react";
import { Bell, CheckCheck, ClipboardList } from "lucide-react";
import {
  getMyNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "../services/complaintService";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  const loadNotifications = async () => {
    const data = await getMyNotifications();
    setNotifications(data);
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    await markNotificationAsRead(id);
    loadNotifications();
  };

  const handleMarkAllRead = async () => {
    await markAllNotificationsAsRead();
    loadNotifications();
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  return (
    <div className="page-container">
      <div className="page-heading heading-between">
        <div>
          <h1>Notifications</h1>
          <p>Stay updated about your complaint activity.</p>
        </div>

        {unreadCount > 0 && (
          <button
            className="mark-all-button"
            onClick={handleMarkAllRead}
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>
        )}
      </div>

      <div className="content-card">
        <div className="notification-summary">
          <Bell size={20} />
          <span>
            {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </span>
        </div>

        {notifications.length === 0 ? (
          <div className="empty-state">
            <ClipboardList size={40} />
            <h3>No notifications yet</h3>
            <p>Updates about your complaints will appear here.</p>
          </div>
        ) : (
          <div className="notification-list">
            {notifications.map((notification) => (
              <div
                className={`notification-item ${
                  notification.read ? "read" : "unread"
                }`}
                key={notification.id}
              >
                <div className="notification-icon">
                  <Bell size={20} />
                </div>

                <div className="notification-content">
                  <strong>{notification.title}</strong>
                  <p>{notification.message}</p>
                  <small>
                    {new Date(notification.createdAt).toLocaleString()}
                  </small>
                </div>

                {!notification.read && (
                  <button
                    className="read-button"
                    onClick={() => handleMarkRead(notification.id)}
                  >
                    Mark read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
