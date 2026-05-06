const Log = require('../utils/logger');
const getNotifications = async (req, res) => {
    await Log(
  "backend",
  "info",
  "controller",
  "Fetching notifications"
);
  const notifications = [
    {
      id: 1,
      type: "Delivery",
      message: "Amazon package arriving",
      isRead: false,
    },
    {
      id: 2,
      type: "Meeting",
      message: "Google Meet at 3 PM",
      isRead: true,
    },
    {
      id: 3,
      type: "Message",
      message: "New message from John",
      isRead: false,
    },
    {
      id: 4,
      type: "App",
      message: "Instagram updated successfully",
      isRead: false,
    },
  ];

  res.json({
    notifications,
  });
};

module.exports = {
  getNotifications,
};
