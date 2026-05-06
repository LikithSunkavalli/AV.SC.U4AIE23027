const getNotifications = async(req,res)=>{
  const notifications=[{
      id: 1,
      type: "Delivery",
      message: "Amazon",
      isRead: false},
    {
      id: 2,
      type: "Meeting",
      message: "Google",
      isRead: true}
    ];
  res.json({notifications});};
module.exports = {getNotifications};