import { Module } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { DoctorController } from './doctor.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Doctor } from './entities/doctor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Doctor])], // ✅ this is required
  controllers: [DoctorController],
  providers: [DoctorService],
  exports: [DoctorService], // optional, useful if other modules use it
})
export class DoctorModule {}
