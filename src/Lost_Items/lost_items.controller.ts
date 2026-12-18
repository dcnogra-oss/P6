import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { LostItemsService } from './lost_items.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('lost-items')
export class LostItemsController {
  constructor(private lostItemsService: LostItemsService) {}

  // Get all lost items (protected)
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.lostItemsService.getAll();
  }

  // Get single lost item by id (protected)
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.lostItemsService.findById(+id);
  }

  // Create lost item (protected)
  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Body()
    body: {
      item_name: string;
      description: string;
      date_lost: string;
      user_id: number;
      status?: string;
    },
  ) {
    return this.lostItemsService.createLostItem(body);
  }

  // Update lost item (protected)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.lostItemsService.updateLostItem(+id, body);
  }

  // Delete lost item (protected)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.lostItemsService.deleteLostItem(+id);
  }
}