import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Doctor } from '../doctor/entities/doctor.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Doctor)
    private doctorRepo: Repository<Doctor>,
    private jwtService: JwtService,
  ) {}

  async validateDoctor(email: string, password: string): Promise<Doctor | null> {
    const doctor = await this.doctorRepo.findOne({ where: { email } });
    if (!doctor || doctor.password !== password) return null; // You should hash passwords in real projects
    return doctor;
  }

  async login(doctor: Doctor) {
    const payload = { sub: doctor.id, email: doctor.email, role: doctor.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}