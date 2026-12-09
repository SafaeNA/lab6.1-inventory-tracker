import { Product } from "../models/Product.js";

// Return the final product price including tax
export function calculateTax(product: Product): number {
    return product.getPriceWithTax();
}