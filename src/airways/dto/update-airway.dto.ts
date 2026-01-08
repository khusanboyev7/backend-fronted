import { IsOptional, IsString, Length, Matches } from 'class-validator';

export class UpdateAirwayDto {
  @IsOptional()
  @IsString()
  @Length(2, 20)
  flightNum?: string;

  @IsOptional()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  departureTime?: string;

  @IsOptional()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  arrivalTime?: string;

  @IsOptional()
  @IsString()
  @Length(2, 100)
  flightCompany?: string;
}
