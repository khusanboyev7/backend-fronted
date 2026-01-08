import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { AirwaysService } from './airways.service';
import { CreateAirwayDto } from './dto/create-airway.dto';
import { UpdateAirwayDto } from './dto/update-airway.dto';

@ApiTags('Airways')
@Controller('airways')
export class AirwaysController {
  constructor(private readonly airwaysService: AirwaysService) {}

  @Get()
  getAll() {
    return this.airwaysService.findAll();
  }

  @Get(':id')
  getOne(@Param('id', ParseIntPipe) id: number) {
    return this.airwaysService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateAirwayDto) {
    return this.airwaysService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateAirwayDto) {
    return this.airwaysService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.airwaysService.delete(id);
  }
}
