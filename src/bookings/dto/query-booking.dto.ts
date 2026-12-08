import { IsIn, IsOptional, IsString, Matches } from 'class-validator';
import {
  BOOKING_ROOMS,
  YYYY_MM_DD_REGEX,
} from './create-booking.dto.js';
import type { BookingRoom } from './create-booking.dto.js';

export class QueryBookingDto {
  @IsOptional()
  @IsString()
  @IsIn(BOOKING_ROOMS)
  room?: BookingRoom;

  @IsOptional()
  @IsString()
  @Matches(YYYY_MM_DD_REGEX, {
    message: 'date must be in YYYY-MM-DD format',
  })
  date?: string;
}