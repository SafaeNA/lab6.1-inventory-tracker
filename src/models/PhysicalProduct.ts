import { Product } from "./Product.js";

export class PhysicalProduct extends Product {
    private weight: number;

    constructor(
        sku: string,
        name: string,
        price: number,
        weight: number
    ) {         
        super(sku, name, price);
        this.weight = weight;
    }

    // Getter to return formatted weight
    get formattedWeight(): string {
        console.log("physical product formatted weight is: ", this.weight)
        return this.weight.toString() + "Kg"
    }

    // Calculate price with 10% tax
    override getPriceWithTax(): number {
        return this.price * 1.10;
    }

    // Display product details including weight
    override displayDetails(): string {
        console.log("physicsl product details including weight: ", super.displayDetails(), this.formattedWeight)
        return `product deatils: ${super.displayDetails()}, Weight: ${this.formattedWeight}`;
    }
}