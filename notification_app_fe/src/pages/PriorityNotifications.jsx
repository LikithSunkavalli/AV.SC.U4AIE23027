import { useEffect, useState } from 'react';
const TYPE_WEIGHTS = {
  Delivery: 4,
  Meeting: 3,
  Message: 2,
  App: 1
};

function PriorityNotifications() {

  const [notifications, setNotifications] = useState([]);
  const [limit, setLimit] = useState(10);


  useEffect(() => {

    loadNotifications();

  }, []);


  const loadNotifications = async () => {

    const data = await fetchNotifications();


    const sorted = data.sort((a, b) => {

      const weightA = TYPE_WEIGHTS[a.type || a.Type] || 0;
      const weightB = TYPE_WEIGHTS[b.type || b.Type] || 0;

      return weightB - weightA;
    });


    setNotifications(sorted);
  };


  return (
    <Box>

      <Typography variant="h4" sx={{ marginBottom: 2 }}>
        Priority Notifications
      </Typography>


      <Select
        value={limit}
        onChange={(e) => setLimit(e.target.value)}
        sx={{ marginBottom: 3 }}
      >
        <MenuItem value={5}>Top 5</MenuItem>
        <MenuItem value={10}>Top 10</MenuItem>
        <MenuItem value={15}>Top 15</MenuItem>
      </Select>


      {
        notifications
          .slice(0, limit)
          .map((notification, index) => (
            <NotificationCard
              key={index}
              notification={notification}
            />
          ))
      }

    </Box>
  );
}

export default PriorityNotifications;