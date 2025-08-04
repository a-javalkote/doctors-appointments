import { IsString, IsDateString, Matches, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAppointmentDto {
  @ApiProperty({ example: 'John Doe', description: 'Name of the patient' })
  @IsString()
  patientName: string;

  @ApiProperty({ example: '2025-08-04', description: 'Date of appointment (YYYY-MM-DD)' })
  @IsDateString()
  date: string;

  @ApiProperty({ example: '10:00', description: 'Start time in HH:mm (24-hour) format' })
  @Matches(/^([0-1]\d|2[0-3]):([0-5]\d)$/, { message: 'Start time must be in HH:mm format' })
  startTime: string;

  @ApiProperty({ example: '10:30', description: 'End time in HH:mm (24-hour) format' })
  @Matches(/^([0-1]\d|2[0-3]):([0-5]\d)$/, { message: 'End time must be in HH:mm format' })
  endTime: string;

  @ApiProperty({ example: 1, description: 'ID of the doctor for this appointment' })
  @IsInt()
  doctorId: number;
}
