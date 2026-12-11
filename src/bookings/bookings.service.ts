import { Injectable, NotFoundException } from '@nestjs/common';
import { createZodValidationException } from '../common/pipes/zod-validation.pipe.js';
import { Booking, INITIAL_BOOKINGS } from './bookings.data.js';
import { CreateBookingSchema } from './schemas/booking.schema.js';
import type {
  CreateBookingDto,
  QueryBookingDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  private bookings: Booking[] = [...INITIAL_BOOKINGS];
  private nextId =
    this.bookings.reduce((max, item) => Math.max(max, item.id), 0) + 1;

  findAll(query: QueryBookingDto) {
    const filtered = this.bookings.filter((item) => {
      const matchRoom = query.room ? item.room === query.room : true;
      const matchDate = query.date ? item.date === query.date : true;
      return matchRoom && matchDate;
    });

    const start = (query.page - 1) * query.limit;

    return {
      data: filtered.slice(start, start + query.limit),
      meta: {
        page: query.page,
        limit: query.limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / query.limit),
      },
    };
  }

  search(q: string): Booking[] {
    const keyword = q.toLowerCase();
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
    const { id: _id, ...currentBooking } = this.bookings[index];
    const parsed = CreateBookingSchema.safeParse({
      ...currentBooking,
      ...dto,
    });
    if (!parsed.success) {
      throw createZodValidationException(parsed.error);
    }

    const updated: Booking = {
      ...this.bookings[index],
      ...parsed.data,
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