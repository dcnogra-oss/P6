import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { LostItemsService } from './lost_items.service';
import { LostItemsController } from './lost_items.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [LostItemsController],
  providers: [LostItemsService],
  exports: [LostItemsService],
})
export class LostItemsModule {}