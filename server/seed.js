const mongoose = require("mongoose");
const Coffee = require("./models/Coffee");

const menuData = [
    { name: "Espresso", price: 3.00, category: "COFFEE", image: "menuCoffee.jpg", description: "Pure, bold, and intense single shot" },
    { name: "Double Espresso", price: 4.00, category: "COFFEE", image: "menuCoffee.jpg", description: "Double the power, double the flavor" },
    { name: "Macchiato", price: 3.50, category: "COFFEE", image: "menuCoffee.jpg", description: "Espresso marked with a dollop of foam" },
    { name: "Green Tea", price: 4.50, category: "TEA", image: "menu-tea.jpg", description: "Refreshing and healthy green tea" },
    { name: "Black Tea", price: 5.00, category: "TEA", image: "menu-tea.jpg", description: "Strong and classic black tea" },
    { name: "Herbal Tea", price: 4.75, category: "TEA", image: "menu-tea.jpg", description: "Relaxing herbal infusion" },
    { name: "Chocolate Shake", price: 5.50, category: "MILK SHAKES", image: "menu-milkshake.jpg", description: "Rich chocolate milkshake" },
    { name: "Vanilla Shake", price: 5.50, category: "MILK SHAKES", image: "menu-milkshake.jpg", description: "Smooth vanilla delight" },
    { name: "Strawberry Shake", price: 4.50, category: "MILK SHAKES", image: "menu-milkshake.jpg", description: "Fresh strawberry flavor" },
];

async function seedDatabase() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/coffeeshop");
        console.log("Connected to MongoDB");

        await Coffee.deleteMany({});
        console.log("Cleared existing menu data");

        await Coffee.insertMany(menuData);
        console.log("Seeded menu data");

        mongoose.connection.close();
    } catch (error) {
        console.error("Error seeding database:", error);
    }
}

seedDatabase();