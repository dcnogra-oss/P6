import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { FoundItemsModule } from './Found_Items/found_items.module';
import { LostItemsModule } from './Lost_Items/lost_items.module';

@Module({
  imports: [
    DatabaseModule,
    UsersModule,
    AuthModule,
    FoundItemsModule,
    LostItemsModule,
  ],
})
export class AppModule {}