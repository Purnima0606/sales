const mongoose = require("mongoose");
const Sales = require("./models/sales");

mongoose.connect("mongodb://127.0.0.1:27017/salesDB");

const data = [
  // 2023 - Electronics
  { year: 2023, month: "Jan", sales: 1200, product: "Electronics" },
  { year: 2023, month: "Feb", sales: 1350, product: "Electronics" },
  { year: 2023, month: "Mar", sales: 1500, product: "Electronics" },
  { year: 2023, month: "Apr", sales: 1420, product: "Electronics" },
  { year: 2023, month: "May", sales: 1600, product: "Electronics" },
  { year: 2023, month: "Jun", sales: 1750, product: "Electronics" },
  { year: 2023, month: "Jul", sales: 1800, product: "Electronics" },
  { year: 2023, month: "Aug", sales: 1900, product: "Electronics" },
  { year: 2023, month: "Sep", sales: 1850, product: "Electronics" },
  { year: 2023, month: "Oct", sales: 2000, product: "Electronics" },
  { year: 2023, month: "Nov", sales: 2200, product: "Electronics" },
  { year: 2023, month: "Dec", sales: 2500, product: "Electronics" },
  // 2024 - Electronics
  { year: 2024, month: "Jan", sales: 1400, product: "Electronics" },
  { year: 2024, month: "Feb", sales: 1550, product: "Electronics" },
  { year: 2024, month: "Mar", sales: 1700, product: "Electronics" },
  { year: 2024, month: "Apr", sales: 1650, product: "Electronics" },
  { year: 2024, month: "May", sales: 1850, product: "Electronics" },
  { year: 2024, month: "Jun", sales: 1950, product: "Electronics" },
  { year: 2024, month: "Jul", sales: 2100, product: "Electronics" },
  { year: 2024, month: "Aug", sales: 2200, product: "Electronics" },
  { year: 2024, month: "Sep", sales: 2150, product: "Electronics" },
  { year: 2024, month: "Oct", sales: 2300, product: "Electronics" },
  { year: 2024, month: "Nov", sales: 2500, product: "Electronics" },
  { year: 2024, month: "Dec", sales: 2800, product: "Electronics" },
  // 2023 - Clothing
  { year: 2023, month: "Jan", sales: 800,  product: "Clothing" },
  { year: 2023, month: "Feb", sales: 950,  product: "Clothing" },
  { year: 2023, month: "Mar", sales: 1100, product: "Clothing" },
  { year: 2023, month: "Apr", sales: 1300, product: "Clothing" },
  { year: 2023, month: "May", sales: 1450, product: "Clothing" },
  { year: 2023, month: "Jun", sales: 1200, product: "Clothing" },
  { year: 2023, month: "Jul", sales: 1000, product: "Clothing" },
  { year: 2023, month: "Aug", sales: 1100, product: "Clothing" },
  { year: 2023, month: "Sep", sales: 1300, product: "Clothing" },
  { year: 2023, month: "Oct", sales: 1500, product: "Clothing" },
  { year: 2023, month: "Nov", sales: 1800, product: "Clothing" },
  { year: 2023, month: "Dec", sales: 2100, product: "Clothing" },
  // 2024 - Clothing
  { year: 2024, month: "Jan", sales: 900,  product: "Clothing" },
  { year: 2024, month: "Feb", sales: 1050, product: "Clothing" },
  { year: 2024, month: "Mar", sales: 1200, product: "Clothing" },
  { year: 2024, month: "Apr", sales: 1400, product: "Clothing" },
  { year: 2024, month: "May", sales: 1550, product: "Clothing" },
  { year: 2024, month: "Jun", sales: 1300, product: "Clothing" },
  { year: 2024, month: "Jul", sales: 1100, product: "Clothing" },
  { year: 2024, month: "Aug", sales: 1200, product: "Clothing" },
  { year: 2024, month: "Sep", sales: 1400, product: "Clothing" },
  { year: 2024, month: "Oct", sales: 1600, product: "Clothing" },
  { year: 2024, month: "Nov", sales: 1900, product: "Clothing" },
  { year: 2024, month: "Dec", sales: 2300, product: "Clothing" },
  // 2023 - Furniture
  { year: 2023, month: "Jan", sales: 500,  product: "Furniture" },
  { year: 2023, month: "Feb", sales: 620,  product: "Furniture" },
  { year: 2023, month: "Mar", sales: 780,  product: "Furniture" },
  { year: 2023, month: "Apr", sales: 900,  product: "Furniture" },
  { year: 2023, month: "May", sales: 1050, product: "Furniture" },
  { year: 2023, month: "Jun", sales: 1100, product: "Furniture" },
  { year: 2023, month: "Jul", sales: 950,  product: "Furniture" },
  { year: 2023, month: "Aug", sales: 870,  product: "Furniture" },
  { year: 2023, month: "Sep", sales: 800,  product: "Furniture" },
  { year: 2023, month: "Oct", sales: 920,  product: "Furniture" },
  { year: 2023, month: "Nov", sales: 1100, product: "Furniture" },
  { year: 2023, month: "Dec", sales: 1400, product: "Furniture" },
  // 2024 - Furniture
  { year: 2024, month: "Jan", sales: 580,  product: "Furniture" },
  { year: 2024, month: "Feb", sales: 700,  product: "Furniture" },
  { year: 2024, month: "Mar", sales: 860,  product: "Furniture" },
  { year: 2024, month: "Apr", sales: 980,  product: "Furniture" },
  { year: 2024, month: "May", sales: 1150, product: "Furniture" },
  { year: 2024, month: "Jun", sales: 1200, product: "Furniture" },
  { year: 2024, month: "Jul", sales: 1050, product: "Furniture" },
  { year: 2024, month: "Aug", sales: 960,  product: "Furniture" },
  { year: 2024, month: "Sep", sales: 880,  product: "Furniture" },
  { year: 2024, month: "Oct", sales: 1020, product: "Furniture" },
  { year: 2024, month: "Nov", sales: 1200, product: "Furniture" },
  { year: 2024, month: "Dec", sales: 1550, product: "Furniture" },
  // 2023 - Food
  { year: 2023, month: "Jan", sales: 2000, product: "Food" },
  { year: 2023, month: "Feb", sales: 1900, product: "Food" },
  { year: 2023, month: "Mar", sales: 2100, product: "Food" },
  { year: 2023, month: "Apr", sales: 2200, product: "Food" },
  { year: 2023, month: "May", sales: 2400, product: "Food" },
  { year: 2023, month: "Jun", sales: 2600, product: "Food" },
  { year: 2023, month: "Jul", sales: 2800, product: "Food" },
  { year: 2023, month: "Aug", sales: 2700, product: "Food" },
  { year: 2023, month: "Sep", sales: 2500, product: "Food" },
  { year: 2023, month: "Oct", sales: 2300, product: "Food" },
  { year: 2023, month: "Nov", sales: 2600, product: "Food" },
  { year: 2023, month: "Dec", sales: 3000, product: "Food" },
  // 2024 - Food
  { year: 2024, month: "Jan", sales: 2200, product: "Food" },
  { year: 2024, month: "Feb", sales: 2100, product: "Food" },
  { year: 2024, month: "Mar", sales: 2300, product: "Food" },
  { year: 2024, month: "Apr", sales: 2400, product: "Food" },
  { year: 2024, month: "May", sales: 2600, product: "Food" },
  { year: 2024, month: "Jun", sales: 2800, product: "Food" },
  { year: 2024, month: "Jul", sales: 3000, product: "Food" },
  { year: 2024, month: "Aug", sales: 2900, product: "Food" },
  { year: 2024, month: "Sep", sales: 2700, product: "Food" },
  { year: 2024, month: "Oct", sales: 2500, product: "Food" },
  { year: 2024, month: "Nov", sales: 2800, product: "Food" },
  { year: 2024, month: "Dec", sales: 3300, product: "Food" },
  // 2025 - Electronics
  { year: 2025, month: "Jan", sales: 1600, product: "Electronics" },
  { year: 2025, month: "Feb", sales: 1750, product: "Electronics" },
  { year: 2025, month: "Mar", sales: 1900, product: "Electronics" },
  { year: 2025, month: "Apr", sales: 1850, product: "Electronics" },
  { year: 2025, month: "May", sales: 2050, product: "Electronics" },
  { year: 2025, month: "Jun", sales: 2200, product: "Electronics" },
  { year: 2025, month: "Jul", sales: 2300, product: "Electronics" },
  { year: 2025, month: "Aug", sales: 2400, product: "Electronics" },
  { year: 2025, month: "Sep", sales: 2350, product: "Electronics" },
  { year: 2025, month: "Oct", sales: 2500, product: "Electronics" },
  { year: 2025, month: "Nov", sales: 2700, product: "Electronics" },
  { year: 2025, month: "Dec", sales: 3000, product: "Electronics" },
  // 2025 - Clothing
  { year: 2025, month: "Jan", sales: 1000, product: "Clothing" },
  { year: 2025, month: "Feb", sales: 1150, product: "Clothing" },
  { year: 2025, month: "Mar", sales: 1300, product: "Clothing" },
  { year: 2025, month: "Apr", sales: 1500, product: "Clothing" },
  { year: 2025, month: "May", sales: 1650, product: "Clothing" },
  { year: 2025, month: "Jun", sales: 1400, product: "Clothing" },
  { year: 2025, month: "Jul", sales: 1200, product: "Clothing" },
  { year: 2025, month: "Aug", sales: 1300, product: "Clothing" },
  { year: 2025, month: "Sep", sales: 1500, product: "Clothing" },
  { year: 2025, month: "Oct", sales: 1700, product: "Clothing" },
  { year: 2025, month: "Nov", sales: 2000, product: "Clothing" },
  { year: 2025, month: "Dec", sales: 2400, product: "Clothing" },
  // 2025 - Furniture
  { year: 2025, month: "Jan", sales: 600,  product: "Furniture" },
  { year: 2025, month: "Feb", sales: 720,  product: "Furniture" },
  { year: 2025, month: "Mar", sales: 880,  product: "Furniture" },
  { year: 2025, month: "Apr", sales: 1000, product: "Furniture" },
  { year: 2025, month: "May", sales: 1150, product: "Furniture" },
  { year: 2025, month: "Jun", sales: 1200, product: "Furniture" },
  { year: 2025, month: "Jul", sales: 1050, product: "Furniture" },
  { year: 2025, month: "Aug", sales: 960,  product: "Furniture" },
  { year: 2025, month: "Sep", sales: 880,  product: "Furniture" },
  { year: 2025, month: "Oct", sales: 1020, product: "Furniture" },
  { year: 2025, month: "Nov", sales: 1200, product: "Furniture" },
  { year: 2025, month: "Dec", sales: 1550, product: "Furniture" },
  // 2025 - Food
  { year: 2025, month: "Jan", sales: 2400, product: "Food" },
  { year: 2025, month: "Feb", sales: 2300, product: "Food" },
  { year: 2025, month: "Mar", sales: 2500, product: "Food" },
  { year: 2025, month: "Apr", sales: 2600, product: "Food" },
  { year: 2025, month: "May", sales: 2800, product: "Food" },
  { year: 2025, month: "Jun", sales: 3000, product: "Food" },
  { year: 2025, month: "Jul", sales: 3200, product: "Food" },
  { year: 2025, month: "Aug", sales: 3100, product: "Food" },
  { year: 2025, month: "Sep", sales: 2900, product: "Food" },
  { year: 2025, month: "Oct", sales: 2700, product: "Food" },
  { year: 2025, month: "Nov", sales: 3000, product: "Food" },
  { year: 2025, month: "Dec", sales: 3500, product: "Food" },
  // 2026 - Electronics
  { year: 2026, month: "Jan", sales: 1700, product: "Electronics" },
  { year: 2026, month: "Feb", sales: 1850, product: "Electronics" },
  { year: 2026, month: "Mar", sales: 2000, product: "Electronics" },
  // 2026 - Clothing
  { year: 2026, month: "Jan", sales: 1100, product: "Clothing" },
  { year: 2026, month: "Feb", sales: 1250, product: "Clothing" },
  { year: 2026, month: "Mar", sales: 1400, product: "Clothing" },
  // 2026 - Furniture
  { year: 2026, month: "Jan", sales: 650, product: "Furniture" },
  { year: 2026, month: "Feb", sales: 770, product: "Furniture" },
  { year: 2026, month: "Mar", sales: 930, product: "Furniture" },
  // 2026 - Food
  { year: 2026, month: "Jan", sales: 2500, product: "Food" },
  { year: 2026, month: "Feb", sales: 2400, product: "Food" },
  { year: 2026, month: "Mar", sales: 2600, product: "Food" },
  
];

async function seed() {
  try {
    await Sales.deleteMany();
    await Sales.insertMany(data);
    console.log(`✅ Seeded ${data.length} records — 4 products × 2 years!`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    process.exit(1);
  }
}

seed();