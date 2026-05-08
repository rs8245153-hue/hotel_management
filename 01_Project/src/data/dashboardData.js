export const dashboardDummyData = {
  stats: [
    {
      id: 1,
      title: "Total Bookings",
      value: 128,
      iconName: "TbBrandBooking",
      bg: "bg-blue-50",
      textColor: "text-blue-700",
    },
    {
      id: 2,
      title: "Total Revenue",
      value: "$12,450",
      iconName: "AiOutlineDollarCircle",
      bg: "bg-green-50",
      textColor: "text-green-700",
    },
    {
      id: 3,
      title: "Total Rooms",
      value: 24,
      iconName: "FiHome",
      bg: "bg-purple-50",
      textColor: "text-purple-700",
    },
  ],
  bookings: [
    {
      id: 1,
      user: { username: "John Doe" },
      room: { roomType: "Deluxe" },
      totalPrice: 250,
      isPaid: true,
    },
    {
      id: 2,
      user: { username: "Alice Smith" },
      room: { roomType: "Suite" },
      totalPrice: 450,
      isPaid: false,
    },
    {
      id: 3,
      user: { username: "Michael Johnson" },
      room: { roomType: "Standard" },
      totalPrice: 180,
      isPaid: true,
    },
    {
      id: 4,
      user: { username: "Emma Brown" },
      room: { roomType: "Deluxe" },
      totalPrice: 300,
      isPaid: false,
    },
  ],
};