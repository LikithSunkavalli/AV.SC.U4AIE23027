import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Select,
  MenuItem
} from '@mui/material';

import NotificationCard from '../components/NotificationCard';
import { fetchNotifications } from '../services/notificationService';

function AllNotifications() {

  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('All');


  useEffect(() => {

    loadNotifications();

  }, []);


  const loadNotifications = async () => {

    const data = await fetchNotifications();

    setNotifications(data);
  };


  const filteredNotifications = filter === 'All'
    ? notifications
    : notifications.filter(
        notification =>
          notification.type === filter ||
          notification.Type === filter
      );


  return (
    <Box>

      <Typography variant="h4" sx={{ marginBottom: 2 }}>
        All Notifications
      </Typography>


      <Select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        sx={{ marginBottom: 3 }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Delivery">Delivery</MenuItem>
        <MenuItem value="Meeting">Meeting</MenuItem>
        <MenuItem value="Message">Message</MenuItem>
        <MenuItem value="App">App</MenuItem>
      </Select>


      {
        filteredNotifications.map((notification, index) => (
          <NotificationCard
            key={index}
            notification={notification}
          />
        ))
      }

    </Box>
  );
}

export default AllNotifications;