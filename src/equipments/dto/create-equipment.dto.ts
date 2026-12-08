import { Type } from 'class-transformer';
import { IsIn, IsInt, IsString, Length, Max, Min } from 'class-validator';

export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];

export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export class CreateEquipmentDto {
  @IsString()
  @Length(1, 120)
  name: string;

  @IsString()
  @IsIn(EQUIPMENT_TYPES)
  type: EquipmentType;

  @IsString()
  @IsIn(EQUIPMENT_STATUSES)
  status: EquipmentStatus;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(5000)
  pricePerDay: number;

  @Type(() => Number)
  @IsInt()
  @Min(2550)
  @Max(2569)
  year: number;
}