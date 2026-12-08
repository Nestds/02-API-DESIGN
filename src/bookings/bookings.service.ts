import { Injectable, NotFoundException } from '@nestjs/common';
import { Booking, INITIAL_BOOKINGS } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { QueryBookingDto } from './dto/query-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

@Injectable()
export class BookingsService {
  private bookings: Booking[] = [...INITIAL_BOOKINGS];
  private nextId =
    this.bookings.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryBookingDto): Booking[] {
    return this.bookings.filter((item) => {
      const matchRoom = query.room ? item.room === query.room : true;
      const matchDate = query.date ? item.date === query.date : true;
      return matchRoom && matchDate;
    });
  }

  search(q?: string): Booking[] {
    const keyword = (q ?? '').trim().toLowerCase();
    if (!keyword) {
      return this.bookings;
    }
    return this.bookings.filter((item) =>
      item.bookedBy.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Booking {
    const found = this.bookings.find((item) => item.id === id);
    if (!found) {
      throw new NotFoundException(`Booking with id "${id}" not found`);
    }
    return found;
  }

  create(dto: CreateBookingDto): Booking {
    const created: Booking = {
      id: this.nextId++,
      ...dto,
    };
    this.bookings.push(created);
    return created;
  }

  update(id: number, dto: UpdateBookingDto): Booking {
    const index = this.bookings.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Booking with id "${id}" not found`);
    }
    const updated: Booking = {
      ...this.bookings[index],
      ...dto,
    };
    this.bookings[index] = updated;
    return updated;
  }

  remove(id: number): void {
    const index = this.bookings.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Booking with id "${id}" not found`);
    }
    this.bookings.splice(index, 1);
  }
}