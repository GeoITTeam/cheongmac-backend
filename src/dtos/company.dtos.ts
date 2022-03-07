import { ApiProperty } from '@nestjs/swagger';

export class CompanyCountInfoDto {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: Number })
  doctorCount: number;

  @ApiProperty({ type: Number })
  doctorTotalCareer: number;

  @ApiProperty({ type: Number })
  surgeryCount: number;

  @ApiProperty({ type: Number })
  patientCount: number;
}

export class UpdateCompanyCountInput {
  @ApiProperty({ type: Number })
  seq: number;

  @ApiProperty({ type: Number })
  doctorCount: number;

  @ApiProperty({ type: Number })
  doctorTotalCareer: number;

  @ApiProperty({ type: Number })
  surgeryCount: number;

  @ApiProperty({ type: Number })
  patientCount: number;
}
