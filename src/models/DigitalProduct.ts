import { Product } from "./Product.js";

export class DigitalProduct extends Product {
    private fileSize: number;

    constructor(
        sku: string,
        name: string,
        price: number,
        fileSize: number
    ) {
        super(sku, name, price);
        this.fileSize = fileSize;
    }

    // return formatted file size
    get formattedFileSize(): string {
        console.log("Digital product file size", this.fileSize)
        return this.fileSize.toString() + " MB"
    }

    // Digital products have no tax
    override getPriceWithTax(): number {
        return this.price;
    }

    // Display product details including file size
    override displayDetails(): string {
        console.log("this is digital product details including file size:", super.displayDetails(), this.formattedFileSize)
        return super.displayDetails(), this.formattedFileSize
    }
}