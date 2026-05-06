import axios from 'axios';

const API_URL = 'http://20.207.122.201/evaluation-service/notifications';

export const fetchNotifications = async () => {

  try {

    const response = await axios.get(API_URL, {
      headers: {
        Authorization: 'Bearer YOUR_ACCESS_TOKEN'
      }
    });

    return response.data.notifications;

  } catch (error) {

    console.log('Error fetching notifications');

    return [];
  }
};