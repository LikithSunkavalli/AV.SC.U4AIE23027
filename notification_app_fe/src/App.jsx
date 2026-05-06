import { useState } from "react";
import NotificationCard from "./components/NotificationCard";

const PRIORITY = {
  Delivery: 4,
  Meeting: 3,
  Message: 2,
  App: 1
};

function App() {

  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");



  const loadNotifications = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/notifications"
      );

      const data = await response.json();

      setNotifications(data.notifications);

    } catch (error) {

      console.log("Error fetching notifications");

    }
  };



  const markAsRead = (id) => {

    const updatedNotifications = notifications.map(
      (notification) => {

        if (notification.id === id) {

          return {
            ...notification,
            isRead: true,
          };
        }

        return notification;
      }
    );

    setNotifications(updatedNotifications);
  };



  const deleteNotification = (id) => {

    const updatedNotifications = notifications.filter(
      (notification) => notification.id !== id
    );

    setNotifications(updatedNotifications);
  };



  const filteredNotifications =

    filter === "All"

      ? notifications

      : notifications.filter(
          (notification) =>
            notification.type === filter
        );



  const sortedNotifications = [...filteredNotifications].sort(
    (a, b) => {

      return (
        PRIORITY[b.type] -
        PRIORITY[a.type]
      );
    }
  );



  return (

    <div style={{ padding: "20px" }}>

      <h1>Notification App</h1>


      <button
        onClick={loadNotifications}
        style={{
          marginBottom: "20px",
          padding: "10px",
        }}
      >
        Load Notifications
      </button>



      <div
        style={{
          marginBottom: "20px",
        }}
      >

        <button
          style={{ marginRight: "10px" }}
          onClick={() => setFilter("All")}
        >
          All
        </button>


        <button
          style={{ marginRight: "10px" }}
          onClick={() => setFilter("Delivery")}
        >
          Delivery
        </button>


        <button
          style={{ marginRight: "10px" }}
          onClick={() => setFilter("Meeting")}
        >
          Meeting
        </button>


        <button
          style={{ marginRight: "10px" }}
          onClick={() => setFilter("Message")}
        >
          Message
        </button>


        <button
          style={{ marginRight: "10px" }}
          onClick={() => setFilter("App")}
        >
          App
        </button>

      </div>



      {
        sortedNotifications.map((notification) => (

          <NotificationCard
            key={notification.id}
            notification={notification}
            markAsRead={markAsRead}
            deleteNotification={deleteNotification}
          />

        ))
      }

    </div>
  );
}

export default App;