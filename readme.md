# Lab 6.1 – Inventory Tracker

## Project Description

This project is a simple inventory tracker built using TypeScript and Object-Oriented Programming (OOP). It manages physical and digital products, displays their details, and calculates their final prices with tax.

Physical products have a 10% tax, while digital products have no tax.

## Features

- Create physical and digital products.
- Display product details, including SKU, name, and price.
- Calculate the final price with tax.
- Display product weight in kilograms.
- Display digital file size in megabytes.
- Store and display different product types in one inventory array.
- Organize code using separate modules.

## Technologies Used

- TypeScript
- Node.js
- npm

## OOP Concepts Used

- **Inheritance:** PhysicalProduct and DigitalProduct inherit from the Product class.
- **Encapsulation:** Private and protected properties help control access to data.
- **Abstraction:** The abstract Product class defines common properties and methods.
- **Polymorphism:** Different product types use the same method to calculate prices with different tax rates.
- **Interfaces:** The IProduct interface defines the required product methods.

## Project Structure

```text
inventory-tracker/
├── src/
│   ├── models/
│   │   ├── Product.ts
│   │   ├── PhysicalProduct.ts
│   │   └── DigitalProduct.ts
│   ├── utils/
│   │   └── taxCalculator.ts
│   └── main.ts
├── package.json
├── tsconfig.json
└── README.md
```

## How to Run the Project

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Compile the TypeScript code:

   ```bash
   npx tsc --watch
   ```

3. Run the compiled JavaScript from the project root:

   ```bash
   node dist/main.js
   ```

## Reflection

1. How does TypeScript enforce type safety in this object-oriented program?

TypeScript enforces type safety by allowing us to define the data types of properties, parameters, and return values. For example, price must be a number and name must be a string. If I use the wrong data type, TypeScript catches the error before running the program.

2. How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?

Inheritance allowed both classes to reuse the common properties and methods from the Product class. Instead of defining sku, name, price, and displayDetails() in each class, I defined them once in the parent class.

3. What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?

Encapsulation helps protect data and control how it can be accessed or modified.
- public: Can be accessed from anywhere.
- private: Can only be accessed within the same class.
- protected: Can be accessed within the same class and its child classes.
This helps keep the code organized and prevents unwanted changes to product properties from outside the class.

4. If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?

I would create a new class called SubscriptionProduct that inherits from the Product class and has its own way of calculating tax. I could add it to the inventory without changing the existing code. Polymorphism allows different product types to use the same method but perform different actions


