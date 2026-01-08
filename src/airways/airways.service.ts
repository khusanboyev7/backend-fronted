import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Airway } from './entity/airways.entity';
import { CreateAirwayDto } from './dto/create-airway.dto';
import { UpdateAirwayDto } from './dto/update-airway.dto';

@Injectable()
export class AirwaysService {
  constructor(
    @InjectRepository(Airway)
    private readonly airwayRepository: Repository<Airway>,
  ) {}

  async findAll(): Promise<Airway[]> {
    return this.airwayRepository.find({
      relations: ['users'],
    });
  }

  async findOne(id: number): Promise<Airway> {
    const airway = await this.airwayRepository.findOne({
      where: { id },
      relations: ['users'],
    });

    if (!airway) {
      throw new NotFoundException('Airway not found');
    }

    return airway;
  }

  async create(dto: CreateAirwayDto): Promise<Airway> {
    const airway = this.airwayRepository.create(dto);
    return this.airwayRepository.save(airway);
  }

  async update(id: number, dto: UpdateAirwayDto): Promise<Airway> {
    const airway = await this.findOne(id);
    Object.assign(airway, dto);
    return this.airwayRepository.save(airway);
  }

  async delete(id: number): Promise<void> {
    const result = await this.airwayRepository.delete(id);

    if (!result.affected) {
      throw new NotFoundException('Airway not found');
    }
  }
}
