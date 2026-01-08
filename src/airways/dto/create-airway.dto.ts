import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAirwayDto {
  @ApiProperty({ example: 'HY100' })
  @IsString()
  @Length(2, 20)
  flightNum: string;

  @ApiProperty({ example: '08:30' })
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  departureTime: string;

  @ApiProperty({ example: '12:30' })
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  arrivalTime: string;

  @ApiProperty({ example: 'UzAir' })
  @IsString()
  @Length(2, 100)
  flightCompany: string;
}
