import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { DoctorService } from '../doctor/doctor.service';
import * as bcrypt from 'bcrypt'; // ✅ Correct import for bcrypt

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const doctorService = app.get(DoctorService);

  // 👇 Clear existing doctors first
  // await doctorService.clearAll();

  const hashedDoctors = await Promise.all([
    {
      name: 'Dr. Sharma',
      specialization: 'Cardiologist',
      email: 'sharma@example.com',
      password: await bcrypt.hash('secure123', 10),
    },
    {
      name: 'Dr. Ramesh',
      specialization: 'Dermatologist',
      email: 'ramesh@example.com',
      password: await bcrypt.hash('secure123', 10),
    },
    {
      name: 'Dr. Neha',
      specialization: 'Neurologist',
      email: 'neha@example.com',
      password: await bcrypt.hash('secure123', 10),
    },
  ]);

  await doctorService.createMany(hashedDoctors);

  console.log('🌱 Seeded doctors');
  await app.close();
}
bootstrap();
