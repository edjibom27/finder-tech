import samsung from "@/assets/products/samsung.jpg";
import pixel from "@/assets/products/pixel.jpg";
import powerbank from "@/assets/products/powerbank.jpg";
import controller from "@/assets/products/controller.jpg";
import phone from "@/assets/products/phone.jpg";
import speaker from "@/assets/products/speaker.jpg";
import laptop from "@/assets/products/laptop.jpg";
import gaming from "@/assets/products/gaming.jpg";
import headphones from "@/assets/products/headphones.jpg";
import tv from "@/assets/products/tv.jpg";
import camera from "@/assets/products/camera.jpg";
import printer from "@/assets/products/printer.jpg";

export const categories = [
  {
    slug: "smartphones",
    name: "Smartphones",
    short: "Smartphones",
    image: phone,
    subcategories: [
      "Apple iPhone",
      "Samsung",
      "Google Pixel",
      "Xiaomi",
      "OnePlus",
      "Oppo",
      "Vivo",
      "Other Android Phones",
    ],
  },
  {
    slug: "audio",
    name: "Speakers & Audio",
    short: "Speakers & Audio",
    image: speaker,
    subcategories: [
      "JBL Speakers",
      "Bluetooth Speakers",
      "Portable Speakers",
      "Home Theatre Systems",
      "Soundbars",
      "Headphones",
      "Earbuds",
      "Wireless Audio",
    ],
  },
  {
    slug: "computers",
    name: "Laptops & Computers",
    short: "Laptops & Computers",
    image: laptop,
    subcategories: [
      "Apple MacBook",
      "Windows Laptops",
      "Desktop Computers",
      "Monitors",
      "Keyboards",
      "Computer Mice",
      "Computer Accessories",
    ],
  },
  {
    slug: "gaming",
    name: "Gaming",
    short: "Gaming",
    image: gaming,
    subcategories: [
      "PlayStation Consoles",
      "Xbox Consoles",
      "Nintendo Consoles",
      "Game Controllers",
      "Video Games",
      "Gaming Accessories",
    ],
  },
  {
    slug: "tv",
    name: "TVs & Entertainment",
    short: "TVs & Entertainment",
    image: tv,
    subcategories: [
      "Smart TVs",
      "Android TVs",
      "Streaming Devices",
      "Projectors",
      "TV Accessories",
    ],
  },
  {
    slug: "security",
    name: "Cameras & Security",
    short: "Cameras & Security",
    image: camera,
    subcategories: ["Security Cameras", "CCTV Systems", "Smart Cameras", "Camera Accessories"],
  },
  {
    slug: "office",
    name: "Printers & Office",
    short: "Printers & Office",
    image: printer,
    subcategories: ["Printers", "Scanners", "Office Accessories"],
  },
  {
    slug: "accessories",
    name: "Accessories",
    short: "Accessories",
    image: powerbank,
    subcategories: [
      "Chargers",
      "Cables",
      "Power Banks",
      "Phone Cases",
      "Screen Protectors",
      "Other Tech Accessories",
    ],
  },
] as const;

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  image: string;
  spec: string;
  condition: "Brand New" | "Fairly Used";
  availability:
    "Available" | "Limited Availability" | "Confirm Availability" | "Currently Unavailable";
  specs: Record<string, string>;
  featured?: boolean;
  popularity: number;
  colors: string[];
};
export const products: Product[] = [
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    brand: "Apple",
    category: "smartphones",
    subcategory: "Apple iPhone",
    price: 7800,
    originalPrice: 8500,
    image: phone,
    spec: "256GB · Natural Titanium",
    condition: "Fairly Used",
    availability: "Confirm Availability",
    specs: {
      Storage: "256GB",
      RAM: "8GB",
      Display: "6.1-inch OLED",
      Battery: "3,274mAh",
      Network: "5G",
      Colour: "Natural Titanium",
    },
    featured: true,
    popularity: 100,
    colors: ["Natural Titanium", "Black Titanium"],
  },
  {
    id: "jbl-charge-5",
    name: "JBL Charge 5",
    brand: "JBL",
    category: "audio",
    subcategory: "JBL Speakers",
    price: 1650,
    originalPrice: 1900,
    image: speaker,
    spec: "40W · 20-hour battery",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: {
      Output: "40W",
      "Battery life": "20 hours",
      Connectivity: "Bluetooth 5.1",
      Waterproof: "IP67",
      Colour: "Black",
    },
    featured: true,
    popularity: 95,
    colors: ["Black", "Blue"],
  },
  {
    id: "macbook-air-m2",
    name: "MacBook Air M2",
    brand: "Apple",
    category: "computers",
    subcategory: "Apple MacBook",
    price: 11500,
    image: laptop,
    spec: "13.6-inch · 8GB / 256GB",
    condition: "Fairly Used",
    availability: "Confirm Availability",
    specs: {
      Processor: "Apple M2",
      RAM: "8GB",
      Storage: "256GB SSD",
      Display: "13.6-inch Retina",
      Graphics: "8-core GPU",
      "Operating system": "macOS",
    },
    featured: true,
    popularity: 90,
    colors: ["Silver", "Midnight"],
  },
  {
    id: "playstation-5",
    name: "PlayStation 5 Slim",
    brand: "Sony",
    category: "gaming",
    subcategory: "PlayStation Consoles",
    price: 6200,
    originalPrice: 6800,
    image: gaming,
    spec: "1TB · Disc Edition",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: {
      Generation: "PlayStation 5",
      Storage: "1TB",
      Edition: "Disc",
      Included: "DualSense controller",
      Colour: "White",
    },
    featured: true,
    popularity: 98,
    colors: ["White"],
  },
  {
    id: "sony-wh-1000xm5",
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "audio",
    subcategory: "Headphones",
    price: 3200,
    image: headphones,
    spec: "Noise cancelling · 30-hour battery",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: {
      Type: "Over-ear",
      "Battery life": "30 hours",
      Connectivity: "Bluetooth 5.2",
      Feature: "Active noise cancellation",
    },
    popularity: 85,
    colors: ["Black", "Silver"],
  },
  {
    id: "samsung-smart-tv",
    name: "Samsung 55” Crystal UHD",
    brand: "Samsung",
    category: "tv",
    subcategory: "Smart TVs",
    price: 5400,
    originalPrice: 6000,
    image: tv,
    spec: "55-inch · 4K Smart TV",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: {
      Display: "55-inch",
      Resolution: "4K UHD",
      "Operating system": "Tizen",
      Connectivity: "Wi-Fi / HDMI",
    },
    popularity: 80,
    colors: ["Black"],
  },
  {
    id: "hikvision-camera",
    name: "Hikvision Dome Camera",
    brand: "Hikvision",
    category: "security",
    subcategory: "Security Cameras",
    price: 850,
    image: camera,
    spec: "4MP · Night vision",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: {
      Resolution: "4MP",
      Feature: "Infrared night vision",
      Connectivity: "PoE",
      Housing: "Weather-resistant",
    },
    popularity: 60,
    colors: ["White"],
  },
  {
    id: "hp-laserjet",
    name: "HP LaserJet M110w",
    brand: "HP",
    category: "office",
    subcategory: "Printers",
    price: 2100,
    image: printer,
    spec: "Wireless · Monochrome laser",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: {
      Type: "Monochrome laser",
      Connectivity: "Wi-Fi / USB",
      Speed: "20 pages per minute",
      Paper: "A4",
    },
    popularity: 65,
    colors: ["White"],
  },
  {
    id: "samsung-galaxy-s24",
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    category: "smartphones",
    subcategory: "Samsung",
    price: 7200,
    image: samsung,
    spec: "256GB · 8GB RAM",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: { RAM: "8GB", Storage: "256GB", Display: "6.2-inch AMOLED", Network: "5G" },
    popularity: 89,
    colors: ["Onyx Black", "Marble Grey"],
  },
  {
    id: "google-pixel-8",
    name: "Google Pixel 8",
    brand: "Google",
    category: "smartphones",
    subcategory: "Google Pixel",
    price: 4800,
    image: pixel,
    spec: "128GB · 8GB RAM",
    condition: "Fairly Used",
    availability: "Confirm Availability",
    specs: { RAM: "8GB", Storage: "128GB", Processor: "Google Tensor G3", Network: "5G" },
    popularity: 72,
    colors: ["Obsidian", "Hazel"],
  },
  {
    id: "dell-inspiron",
    name: "Dell Inspiron 15",
    brand: "Dell",
    category: "computers",
    subcategory: "Windows Laptops",
    price: 5600,
    image: laptop,
    spec: "Intel i5 · 16GB / 512GB SSD",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: {
      Processor: "Intel Core i5",
      RAM: "16GB",
      Storage: "512GB SSD",
      "Operating system": "Windows 11",
    },
    popularity: 70,
    colors: ["Silver"],
  },
  {
    id: "anker-power-bank",
    name: "Anker PowerCore 20K",
    brand: "Anker",
    category: "accessories",
    subcategory: "Power Banks",
    price: 650,
    image: powerbank,
    spec: "20,000mAh · USB-C",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: { Capacity: "20,000mAh", Connectivity: "USB-C", Output: "20W" },
    popularity: 68,
    colors: ["Black"],
  },
  {
    id: "jbl-flip-6",
    name: "JBL Flip 6",
    brand: "JBL",
    category: "audio",
    subcategory: "Portable Speakers",
    price: 1250,
    image: speaker,
    spec: "30W · IP67 waterproof",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: { Output: "30W", "Battery life": "12 hours", Waterproof: "IP67" },
    popularity: 77,
    colors: ["Black", "Blue"],
  },
  {
    id: "dualsense-controller",
    name: "DualSense Controller",
    brand: "Sony",
    category: "gaming",
    subcategory: "Game Controllers",
    price: 950,
    image: controller,
    spec: "PS5 · Wireless controller",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: {
      Compatibility: "PlayStation 5 / PC",
      Connectivity: "Bluetooth / USB-C",
      Feature: "Haptic feedback",
    },
    popularity: 78,
    colors: ["White", "Black"],
  },
  {
    id: "lg-smart-tv",
    name: "LG 43” UHD Smart TV",
    brand: "LG",
    category: "tv",
    subcategory: "Smart TVs",
    price: 3800,
    image: tv,
    spec: "43-inch · 4K UHD",
    condition: "Brand New",
    availability: "Currently Unavailable",
    specs: { Display: "43-inch", Resolution: "4K", "Operating system": "webOS" },
    popularity: 58,
    colors: ["Black"],
  },
  {
    id: "epson-ecotank",
    name: "Epson EcoTank L3250",
    brand: "Epson",
    category: "office",
    subcategory: "Printers",
    price: 3400,
    image: printer,
    spec: "Colour · Print, scan & copy",
    condition: "Brand New",
    availability: "Confirm Availability",
    specs: { Type: "Ink tank", Function: "Print / scan / copy", Connectivity: "Wi-Fi / USB" },
    popularity: 54,
    colors: ["Black"],
  },
];
export const money = (value: number) => `GH₵${value.toLocaleString("en-GH")}`;
export const depositAmounts = (total: number, percentage = 50) => {
  const deposit = Math.round(total * percentage) / 100;
  return { deposit, balance: total - deposit };
};
export const orderStatuses = [
  "Order Received",
  "Awaiting Deposit",
  "Deposit Confirmed",
  "Processing",
  "Product Secured",
  "In Transit",
  "Arrived in Ghana",
  "Ready for Delivery/Collection",
  "Delivered",
];
export const filterProducts = (
  items: Product[],
  filter: {
    query?: string;
    category?: string;
    brand?: string;
    condition?: string;
    min?: number;
    max?: number;
    sort?: string;
    subcategory?: string;
    availability?: string;
    specification?: string;
  },
) => {
  const result = items.filter(
    (p) =>
      (!filter.query ||
        `${p.name} ${p.brand} ${p.spec}`.toLowerCase().includes(filter.query.toLowerCase())) &&
      (!filter.category || filter.category === "all" || p.category === filter.category) &&
      (!filter.brand || p.brand === filter.brand) &&
      (!filter.condition || p.condition === filter.condition) &&
      p.price >= (filter.min ?? 0) &&
      p.price <= (filter.max ?? Infinity) &&
      (!filter.subcategory || p.subcategory === filter.subcategory) &&
      (!filter.availability || p.availability === filter.availability) &&
      (!filter.specification || Object.values(p.specs).includes(filter.specification)),
  );
  if (filter.sort === "price-low") result.sort((a, b) => a.price - b.price);
  if (filter.sort === "price-high") result.sort((a, b) => b.price - a.price);
  if (filter.sort === "popular") result.sort((a, b) => b.popularity - a.popularity);
  if (filter.sort === "newest") result.reverse();
  return result;
};
