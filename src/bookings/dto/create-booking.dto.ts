import { Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsString,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';

export const BOOKING_ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;
export type BookingRoom = (typeof BOOKING_ROOMS)[number];

export const YYYY_MM_DD_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export class CreateBookingDto {
  @IsString()
  @IsIn(BOOKING_ROOMS)
  room: BookingRoom;

  @IsString()
  @Length(1, 80)
  bookedBy: string;

  @IsString()
  @Matches(YYYY_MM_DD_REGEX, {
    message: 'date must be in YYYY-MM-DD format',
  })
  date: string;

  @Type(() => Number)
  @IsInt()
  @Min(8)
  @Max(18)
  startHour: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(4)
  hours: number;
}