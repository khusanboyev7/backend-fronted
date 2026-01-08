import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AirwaysService } from './airways.service';
import { AirwaysController } from './airways.controller';
import { Airway } from './entity/airways.entity';
import { User } from '../users/entity/users.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Airway, User])],
  controllers: [AirwaysController],
  providers: [AirwaysService],
  exports: [AirwaysService],
})
export class AirwaysModule {}
