import { Product } from "./models/Product.js";
import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";

// Create physical products
const laptop = new PhysicalProduct("P001", "Laptop", 1000, 2.5);
const keyboard = new PhysicalProduct("P002", "Keyboard", 50, 0.8);

// Create digital products
const ebook = new DigitalProduct("D001", "E-book", 20, 5);
const software = new DigitalProduct("D002", "Software", 100, 500);

// Store all products in one array
const inventory: Product[] = [
    laptop,
    keyboard,
    ebook,
    software
];

// Loop through the inventory
for (const product of inventory) {
    console.log("product details", product.displayDetails());

    const finalPrice = calculateTax(product);

    console.log("Final Price: ", finalPrice.toFixed(2));
}