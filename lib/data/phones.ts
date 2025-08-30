export type Phone = {
  id: string;
  brand: string;
  model: string;
  storage: number; // GB
  price: number;   // INR
  image?: string;
  baseSellPrice: number; // base for quote engine
};

export const PHONES: Phone[] = [
  { id: "ip13-128", brand: "Apple", model: "iPhone 13", storage: 128, price: 38999, baseSellPrice: 28000 },
  { id: "ip12-64",  brand: "Apple", model: "iPhone 12", storage: 64,  price: 26999, baseSellPrice: 18000 },
  { id: "s23-256",  brand: "Samsung", model: "Galaxy S23", storage: 256, price: 44999, baseSellPrice: 33000 },
  { id: "s22-128",  brand: "Samsung", model: "Galaxy S22", storage: 128, price: 31999, baseSellPrice: 22000 },
  { id: "rn12-128", brand: "Xiaomi", model: "Redmi Note 12", storage: 128, price: 11999, baseSellPrice: 8000 },
  { id: "px7-128",  brand: "Google", model: "Pixel 7", storage: 128, price: 35999, baseSellPrice: 25000 },
  { id: "one11-256",brand: "OnePlus", model: "OnePlus 11", storage: 256, price: 39999, baseSellPrice: 29000 },
  { id: "motoe-64", brand: "Motorola", model: "Moto E", storage: 64, price: 7999, baseSellPrice: 4500 },
];

export const BRANDS = Array.from(new Set(PHONES.map(p => p.brand))).sort();
