function NotificationCard({ notification, markAsRead, deleteNotification }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "8px",
        backgroundColor: notification.isRead ? "#f5f5f5" : "#dbeafe",
      }}
    >
      <h3>{notification.type}</h3>

      <p>{notification.message}</p>

      <small>{notification.isRead ? "Read" : "Unread"}</small>

      <p>
        Priority:
        {notification.type === "Delivery"
          ? " High"
          : notification.type === "Meeting"
            ? " Medium"
            : " Low"}
      </p>

      <br />

      {!notification.isRead && (
        <button
          style={{
            marginTop: "10px",
            marginRight: "10px",
          }}
          onClick={() => markAsRead(notification.id)}
        >
          Mark As Read
        </button>
      )}

      <button
        style={{
          marginTop: "10px",
        }}
        onClick={() => deleteNotification(notification.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default NotificationCard;
