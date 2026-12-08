import { IsIn, IsOptional, IsString } from 'class-validator';
import {
  EQUIPMENT_STATUSES,
  EQUIPMENT_TYPES,
} from './create-equipment.dto.js';
import type {
  EquipmentStatus,
  EquipmentType,
} from './create-equipment.dto.js';

export class QueryEquipmentDto {
  @IsOptional()
  @IsString()
  @IsIn(EQUIPMENT_TYPES)
  type?: EquipmentType;

  @IsOptional()
  @IsString()
  @IsIn(EQUIPMENT_STATUSES)
  status?: EquipmentStatus;
}