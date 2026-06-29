import type { Product } from "../schemas/product.schema";

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Keyboard Mekanik",
    price: 750000,
    description: "Keyboard mekanik hot-swappable dengan switch linear dan backlight RGB.",
  },
  {
    id: "2",
    name: "Mouse Wireless",
    price: 320000,
    description: "Mouse nirkabel ringan 58g dengan sensor 26K DPI dan baterai tahan lama.",
  },
  {
    id: "3",
    name: 'Monitor 27" QHD',
    price: 2850000,
    description: "Panel IPS 27 inci 2560x1440 165Hz, ideal untuk kerja dan gaming.",
  },
  {
    id: "4",
    name: "Headset USB-C",
    price: 540000,
    description: "Headset over-ear dengan noise cancelling dan mikrofon detachable.",
  },
];
