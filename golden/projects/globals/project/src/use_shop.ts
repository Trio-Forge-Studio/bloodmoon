/// <reference types="shop" />
/// <reference types="street" />
export const both = (price: Shop.Price) => price + price;
export const parts = (part: Library.Part) => part + part;
export const far = (street: Street) => street.length + street.length;
