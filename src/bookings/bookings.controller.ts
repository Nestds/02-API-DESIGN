import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { BookingsService } from './bookings.service.js';
import {
  CreateBookingSchema,
  QueryBookingSchema,
  SearchBookingSchema,
  UpdateBookingSchema,
} from './schemas/booking.schema.js';
import type {
  CreateBookingDto,
  QueryBookingDto,
  SearchBookingDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Controller('v1/bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBookingSchema)) query: QueryBookingDto,
  ) {
    return this.bookingsService.findAll(query);
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchBookingSchema))
    query: SearchBookingDto,
  ) {
    return this.bookingsService.search(query.q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body(new ZodValidationPipe(CreateBookingSchema)) dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema)) dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    this.bookingsService.remove(id);
  }
}