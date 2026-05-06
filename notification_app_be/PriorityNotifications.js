process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
require("dotenv").config();

const axios = require("axios");

const generateToken = require("./utils/auth");

const PRIORITY_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

const getPriorityScore = (notification) => {
  const weight = PRIORITY_WEIGHTS[notification.Type] || 0;

  const timestampScore = new Date(notification.Timestamp).getTime();

  return weight * 10000000000000 + timestampScore;
};

const getTopNotifications = async () => {
  try {
    // generate fresh token

    const token = await generateToken();

    console.log("Access Token Generated");

    // fetch notifications

    const response = await axios.get(
      "https://20.207.122.201/evaluation-service/notifications",

      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const notifications = response.data.notifications;

    // keep unread notifications only

    const unreadNotifications = notifications.filter(
      (notification) => notification.isRead !== true,
    );

    // sort by priority + recency

    const sortedNotifications = unreadNotifications.sort(
      (a, b) => getPriorityScore(b) - getPriorityScore(a),
    );

    // get top 10

    const top10 = sortedNotifications.slice(0, 10);

    console.log("\nTop 10 Priority Notifications:\n");

    top10.forEach((notification, index) => {
      console.log(
        `${index + 1}. ` +
          `[${notification.Type}] ` +
          `${notification.Message || notification.message}` +
          ` | ${notification.Timestamp}`,
      );
    });
  } catch (error) {
    console.log("Error fetching notifications");

    console.log(error.response?.data);

    console.log(error.message);
  }
};

getTopNotifications();
