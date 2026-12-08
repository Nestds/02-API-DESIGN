import { EquipmentStatus, EquipmentType } from './dto/create-equipment.dto.js';

export interface Equipment {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}

export const INITIAL_EQUIPMENTS: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS R6 Camera',
    type: 'camera',
    status: 'available',
    pricePerDay: 450,
    year: 2567,
  },
  {
    id: 2,
    name: 'MacBook Pro 14 M3',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 600,
    year: 2568,
  },
  {
    id: 3,
    name: 'LiDAR Depth Sensor Kit',
    type: 'sensor',
    status: 'available',
    pricePerDay: 250,
    year: 2566,
  },
  {
    id: 4,
    name: 'Epson 4K Lab Projector',
    type: 'projector',
    status: 'repair',
    pricePerDay: 500,
    year: 2565,
  },
];