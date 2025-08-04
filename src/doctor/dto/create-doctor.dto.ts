import { IsString, IsEmail, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDoctorDto {
  @ApiProperty({ example: 'Dr. ABC', description: 'Name of the doctor' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Dermatologist', description: 'Doctor specialization' })
  @IsString()
  specialization: string;

  @ApiProperty({ example: 'abc@example.com', description: 'Doctor email' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'secure123', description: 'Password (min 6 chars)' })
  @IsString()
  @MinLength(6)
  password: string;
}