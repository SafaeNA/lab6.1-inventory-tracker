// Interface defining the required product methods
export interface IProduct {
  displayDetails(): string;
  getPriceWithTax(): number;
}

// Base class
export abstract class Product implements IProduct {
  protected sku: string;
  protected name: string;
  protected price: number;

  constructor(sku: string, name: string, price: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
  }

  // Return product details
  displayDetails(): string {
    console.log("product SKU: ", this.sku);
    console.log("product name: ", this.name);
    console.log("product price: ", this.price.toFixed(2));
    return `SKU: ${this.sku}
            Name: ${this.name}
            Price: $${this.price.toFixed(2)}`;
  }

  // Each subclass will implement its own tax calculation
  abstract getPriceWithTax(): number;
}
