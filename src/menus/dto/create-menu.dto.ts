import { Type } from 'class-transformer';
import { IsIn, IsInt, IsString, Length, Max, Min } from 'class-validator';

export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;
export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export class CreateMenuDto {
  @IsString()
  @Length(1, 120)
  name: string;

  @IsString()
  @Length(1, 60)
  shop: string;

  @IsString()
  @IsIn(MENU_CATEGORIES)
  category: MenuCategory;

  @Type(() => Number)
  @IsInt()
  @Min(10)
  @Max(500)
  price: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(5)
  spicyLevel: number;
}