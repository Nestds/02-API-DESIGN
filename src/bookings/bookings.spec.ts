import { BadRequestException } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { BookingsService } from './bookings.service.js';
import {
  CreateBookingSchema,
  QueryBookingSchema,
  UpdateBookingSchema,
} from './schemas/booking.schema.js';

const validBooking = {
  room: 'R301',
  bookedBy: 'Test User',
  date: '2026-12-08',
  startHour: 16,
  hours: 4,
};

describe('Bookings validation', () => {
  it('accepts a valid booking and trims the booker name', () => {
    const result = CreateBookingSchema.parse({
      ...validBooking,
      bookedBy: ' Test User ',
    });

    expect(result.bookedBy).toBe('Test User');
  });

  it('rejects impossible dates, excessive end times, and client-supplied IDs', () => {
    expect(
      CreateBookingSchema.safeParse({
        ...validBooking,
        date: '2026-02-30',
      }).success,
    ).toBe(false);
    expect(
      CreateBookingSchema.safeParse({
        ...validBooking,
        startHour: 18,
        hours: 3,
      }).success,
    ).toBe(false);
    expect(
      CreateBookingSchema.safeParse({
        ...validBooking,
        id: 20,
      }).success,
    ).toBe(false);
  });

  it('coerces and defaults pagination query values', () => {
    expect(QueryBookingSchema.parse({ page: '2', limit: '5' })).toMatchObject({
      page: 2,
      limit: 5,
    });
    expect(QueryBookingSchema.parse({})).toMatchObject({
      page: 1,
      limit: 10,
    });
  });

  it('rejects empty updates and reports validation errors as HTTP 400', () => {
    expect(UpdateBookingSchema.safeParse({}).success).toBe(false);

    const pipe = new ZodValidationPipe(CreateBookingSchema);
    expect(() => pipe.transform({ ...validBooking, room: 'R999' })).toThrow(
      BadRequestException,
    );
  });
});

describe('BookingsService', () => {
  it('rejects a partial update that would move an existing booking past 20:00', () => {
    const service = new BookingsService();

    expect(() => service.update(1, { startHour: 18 })).toThrow(
      BadRequestException,
    );
  });
});
