import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { FoundItemsService } from './found_items.service';
import { FoundItemsController } from './found_items.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [FoundItemsController],
  providers: [FoundItemsService],
  exports: [FoundItemsService],
})
export class FoundItemsModule {}