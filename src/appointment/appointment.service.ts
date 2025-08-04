import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, LessThan, MoreThan, Raw } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { Doctor } from '../doctor/entities/doctor.entity';

@Injectable()
export class AppointmentService {
    constructor(
        @InjectRepository(Appointment)
        private appointmentRepo: Repository<Appointment>,
        @InjectRepository(Doctor)
        private doctorRepo: Repository<Doctor>,
    ) { }


    async findAll() {
        return this.appointmentRepo.find({
            relations: ['doctor'],
            order: { date: 'ASC', startTime: 'ASC' },
        });
    }
    async create(dto: CreateAppointmentDto) {
        const doctor = await this.doctorRepo.findOne({ where: { id: dto.doctorId } });
        if (!doctor) throw new BadRequestException('Doctor not found');

        // Validate time format (e.g., endTime > startTime)
        if (dto.endTime <= dto.startTime) {
            throw new BadRequestException('End time must be after start time');
        }

        // Check for overlap (any appointment where start < newEnd AND end > newStart)
        const overlapping = await this.appointmentRepo
            .createQueryBuilder('a')
            .where('a.doctorId = :doctorId', { doctorId: dto.doctorId })
            .andWhere('a.date = :date', { date: dto.date })
            .andWhere(
                `(a.startTime < :endTime AND a.endTime > :startTime)`,
                {
                    startTime: dto.startTime,
                    endTime: dto.endTime,
                },
            )
            .getOne();

        if (overlapping) {
            throw new BadRequestException('Time slot overlaps with an existing appointment');
        }

        const appointment = this.appointmentRepo.create({
            patientName: dto.patientName,
            date: dto.date,
            startTime: dto.startTime,
            endTime: dto.endTime,
            doctor,
        });

        return this.appointmentRepo.save(appointment);
    }
}
