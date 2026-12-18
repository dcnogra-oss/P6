import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { FoundItemsService } from './found_items.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('found-items')
export class FoundItemsController {
  constructor(private foundItemsService: FoundItemsService) {}

  // Get all found items (protected)
  @UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return this.foundItemsService.getAll();
  }

  // Get single found item by id (protected)
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.foundItemsService.findById(+id);
  }

  // Create found item (protected)
  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @Body()
    body: {
      item_name: string;
      description: string;
      date_found: string;
      found_by: number;
      status?: string;
    },
  ) {
    return this.foundItemsService.createFoundItem(body);
  }

  // Update found item (protected)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.foundItemsService.updateFoundItem(+id, body);
  }

  // Delete found item (protected)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.foundItemsService.deleteFoundItem(+id);
  }
}