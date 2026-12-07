// SAMPLE DATA for the /owner page. None of these numbers are real.

export const OWNER_STATS = {
  date: "Today",
  ordersToday: 148,
  revenueToday: 186_400,
  avgOrderValue: 1_260,
  repeatCustomerRate: 0.38,
  newClubMembers: 23,
  byBranch: [
    { name: "Faisal Town", orders: 91 },
    { name: "Johar Town", orders: 57 },
  ],
  byType: [
    { name: "Pickup", orders: 62 },
    { name: "Delivery", orders: 86 },
  ],
  topItems: [
    { name: "Okhlahoma", qty: 64 },
    { name: "Nashville Mess", qty: 51 },
    { name: "Loaded Fries", qty: 47 },
    { name: "Korean Wings", qty: 39 },
    { name: "Mac N' Loaded", qty: 31 },
  ],
  busiestHours: [
    { hour: "1pm", orders: 9 },
    { hour: "4pm", orders: 11 },
    { hour: "8pm", orders: 24 },
    { hour: "10pm", orders: 31 },
    { hour: "12am", orders: 27 },
    { hour: "1am", orders: 15 },
  ],
  repeatCustomers: [
    { name: "Ali R.", visits: 9, favourite: "Bacon Beast" },
    { name: "Hira S.", visits: 7, favourite: "Korean Drip" },
    { name: "Usman K.", visits: 6, favourite: "Okhlahoma" },
    { name: "Fatima A.", visits: 5, favourite: "Alfredo Pasta" },
  ],
};
