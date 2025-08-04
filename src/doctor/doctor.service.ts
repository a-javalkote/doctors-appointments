import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './entities/doctor.entity';
import  moment from 'moment';
import bcrypt from 'bcrypt';

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(Doctor)
    private doctorRepo: Repository<Doctor>,
  ) {}

  async clearAll(): Promise<void> {
    await this.doctorRepo.clear();
  }

  async findAll(specialization?: string, page = 1, limit = 10) {
    const query = this.doctorRepo.createQueryBuilder('doctor');

    if (specialization) {
      query.where('doctor.specialization ILIKE :specialization', {
        specialization: `%${specialization}%`,
      });
    }

    query.skip((page - 1) * limit).take(limit);

    const [data, total] = await query.getManyAndCount();

    return {
      data,
      total,
      page,
      pageSize: limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number) {
    const doctor = await this.doctorRepo.findOneBy({ id });
    if (!doctor) throw new NotFoundException('Doctor not found');
    return doctor;
  }

async createMany(doctors: { name: string; specialization: string; email: string; password: string }[]) {
  const entities = this.doctorRepo.create(
    await Promise.all(
      doctors.map(async (doc) => ({
        ...doc,
        password: await bcrypt.hash(doc.password, 10),
      }))
    )
  );
  return this.doctorRepo.save(entities);
}
  async update(id: number, data: Partial<Doctor>) {
    const doctor = await this.findOne(id);
    Object.assign(doctor, data);
    return this.doctorRepo.save(doctor);
  }

  async remove(id: number) {
    const doctor = await this.findOne(id);
    return this.doctorRepo.remove(doctor);
  }

  async getAvailableSlots(doctorId: number, date: string) {
    const doctor = await this.doctorRepo
      .createQueryBuilder('doctor')
      .leftJoinAndSelect('doctor.appointments', 'appointment')
      .where('doctor.id = :doctorId', { doctorId })
      .andWhere('appointment.date = :date', { date })
      .getOne();

    const bookedSlots = doctor?.appointments || [];

    const start = moment('09:00', 'HH:mm');
    const end = moment('17:00', 'HH:mm');
    const allSlots: { startTime: string; endTime: string }[] = [];

    while (start < end) {
      const slotStart = start.format('HH:mm');
      const slotEnd = start.clone().add(30, 'minutes').format('HH:mm');

      const isBooked = bookedSlots.some(
        (a) => a.startTime === slotStart && a.endTime === slotEnd,
      );

      if (!isBooked) {
        allSlots.push({ startTime: slotStart, endTime: slotEnd });
      }

      start.add(30, 'minutes');
    }

    return allSlots;
  }
}
