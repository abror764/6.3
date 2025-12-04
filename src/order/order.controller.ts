import { Controller, Post, Get, Body } from '@nestjs/common';
import { OrderService } from './order.service';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Get()
  getAll() {
    return this.orderService.getOrders();
  }

  @Post()
  create(@Body() body) {
    return this.orderService.createOrder(body);
  }
}
