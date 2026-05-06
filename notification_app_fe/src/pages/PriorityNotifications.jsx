const axios = require("axios");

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
    const response = await axios.get(
      "http://20.207.122.201/evaluation-service/notifications",

      {
        headers: {
          Authorization: `Bearer YOUR_ACCESS_TOKEN`,
        },
      },
    );

    const notifications = response.data.notifications;

    const unreadNotifications = notifications.filter(
      (notification) => notification.isRead !== true,
    );

    const sortedNotifications = unreadNotifications.sort(
      (a, b) => getPriorityScore(b) - getPriorityScore(a),
    );

    const top10 = sortedNotifications.slice(0, 10);

    console.log("\nTop Priority Notifications:\n");

    top10.forEach((notification, index) => {
      console.log(
        `${index + 1}. ` +
          `[${notification.Type}] ` +
          `${notification.Message || notification.message}`,
      );
    });
  } catch (error) {
    console.log("Error fetching notifications");
  }
};

getTopNotifications();
