import { MenuCategory } from './dto/create-menu.dto.js';

export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}

export const INITIAL_MENUS: Menu[] = [
  {
    id: 1,
    name: 'ข้าวกะเพราหมูกรอบไข่ดาว',
    shop: 'ครัวป้าแดง',
    category: 'rice',
    price: 60,
    spicyLevel: 4,
  },
  {
    id: 2,
    name: 'Pad Thai Goong Sod',
    shop: 'Baan Noodle',
    category: 'noodle',
    price: 75,
    spicyLevel: 2,
  },
  {
    id: 3,
    name: 'ชาเย็นนมสด',
    shop: 'Cafe Canteen',
    category: 'drink',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 4,
    name: 'บัวลอยเผือกมะพร้าวอ่อน',
    shop: 'หวานใจโรงอาหาร',
    category: 'dessert',
    price: 40,
    spicyLevel: 0,
  },
];