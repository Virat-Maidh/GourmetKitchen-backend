import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('menu')
  getMenu() {
    return this.appService.getMenu();
  }

  @Get('orders')
  getOrders() {
    return this.appService.getOrders();
  }

  @Post('order')
  placeOrder(@Body() body: any) {
    return this.appService.placeOrder(body.items, body.total);
  }
}