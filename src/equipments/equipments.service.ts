import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { QueryEquipmentDto } from './dto/query-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { Equipment, INITIAL_EQUIPMENTS } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private equipments: Equipment[] = [...INITIAL_EQUIPMENTS];
  private nextId =
    this.equipments.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryEquipmentDto): Equipment[] {
    return this.equipments.filter((item) => {
      const matchType = query.type ? item.type === query.type : true;
      const matchStatus = query.status ? item.status === query.status : true;
      return matchType && matchStatus;
    });
  }

  search(q?: string): Equipment[] {
    const keyword = (q ?? '').trim().toLowerCase();
    if (!keyword) {
      return this.equipments;
    }
    return this.equipments.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Equipment {
    const found = this.equipments.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Equipment with id "${id}" not found`);
    }
    return found;
  }

  create(dto: CreateEquipmentDto): Equipment {
    const created: Equipment = {
      id: this.nextId++,
      ...dto,
    };
    this.equipments.push(created);
    return created;
  }

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    const index = this.equipments.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Equipment with id "${id}" not found`);
    }
    const updated: Equipment = {
      ...this.equipments[index],
      ...dto,
    };
    this.equipments[index] = updated;
    return updated;
  }

  remove(id: number): void {
    const index = this.equipments.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Equipment with id "${id}" not found`);
    }
    this.equipments.splice(index, 1);
  }
}