import { z } from 'zod';

export const BOOKING_ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;

const BookingFieldsSchema = z
  .object({
    room: z.enum(BOOKING_ROOMS),
    bookedBy: z.string().trim().min(1).max(80),
    date: z.iso.date(),
    startHour: z.number().int().min(8).max(18),
    hours: z.number().int().min(1).max(4),
  })
  .strict();

export const CreateBookingSchema = BookingFieldsSchema.refine(
  (booking) => booking.startHour + booking.hours <= 20,
  {
    path: ['hours'],
    message: 'startHour + hours must not exceed 20',
  },
);

export const UpdateBookingSchema = BookingFieldsSchema.partial()
  .strict()
  .refine((booking) => Object.keys(booking).length > 0, {
    message: 'At least one field must be provided',
  })
  .refine(
    (booking) =>
      booking.startHour === undefined ||
      booking.hours === undefined ||
      booking.startHour + booking.hours <= 20,
    {
      path: ['hours'],
      message: 'startHour + hours must not exceed 20',
    },
  );

export const QueryBookingSchema = z
  .object({
    room: z.enum(BOOKING_ROOMS).optional(),
    date: z.iso.date().optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
  })
  .strict();

export const SearchBookingSchema = z
  .object({
    q: z.string().trim().min(1, 'q must not be empty'),
  })
  .strict();

export type BookingRoom = (typeof BOOKING_ROOMS)[number];
export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingDto = z.infer<typeof QueryBookingSchema>;
export type SearchBookingDto = z.infer<typeof SearchBookingSchema>;
