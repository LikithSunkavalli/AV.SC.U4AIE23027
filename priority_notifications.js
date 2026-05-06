const axios = require('axios');

const TYPE_WEIGHTS = {
  Delivery: 4,
  Meeting: 3,
  Message: 2,
  App: 1
};

async function getTopNotifications() {

  try {

    const response = await axios.get(
      'http://20.207.122.201/evaluation-service/notifications',
      {
        headers: {
          Authorization: 'Bearer YOUR_ACCESS_TOKEN'
        }
      }
    );

    const notifications = response.data.notifications;


    const unreadNotifications = notifications.filter(
      notification => notification.isRead !== true
    );


    const sortedNotifications = unreadNotifications.sort((a, b) => {

      const weightA = TYPE_WEIGHTS[a.type] || 0;
      const weightB = TYPE_WEIGHTS[b.type] || 0;


      if (weightB !== weightA) {
        return weightB - weightA;
      }


      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });


    const top10 = sortedNotifications.slice(0, 10);


    console.log('\nTop Priority Notifications:\n');

    top10.forEach((notification, index) => {

      console.log(`${index + 1}. [${notification.type}] ${notification.Message}`);

    });

  } catch (error) {

    console.log('Error fetching notifications');

  }
}


getTopNotifications();