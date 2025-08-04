import {
    Controller, Get, Post, Body, Param, Query,
    Put, Delete
} from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { CreateDoctorDto } from './dto/create-doctor.dto';

@Controller('doctors')
export class DoctorController {
    constructor(private readonly doctorService: DoctorService) { }


    @ApiQuery({ name: 'specialization', required: false, type: String, description: 'Optional specialization filter' })
    @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number for pagination' })
    @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Page size for pagination' })
    @Get()
    findAll(
        @Query('specialization') specialization?: string,
        @Query('page') page = 1,
        @Query('limit') limit = 10,
    ) {
        return this.doctorService.findAll(specialization, Number(page), Number(limit));
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.doctorService.findOne(+id);
    }

    @ApiBody({
        type: [CreateDoctorDto],
        description: 'Array of doctor objects to create',
    })
    @Post()
    createMany(@Body() doctors: CreateDoctorDto[]) {
        return this.doctorService.createMany(doctors);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body: any) {
        return this.doctorService.update(+id, body);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.doctorService.remove(+id);
    }

    @Get(':id/slots')
    @ApiOperation({ summary: 'Get available slots for a doctor on a specific date' })
    @ApiParam({ name: 'id', description: 'Doctor ID', type: Number })
    @ApiQuery({ name: 'date', required: true, description: 'Date in YYYY-MM-DD format' })
    @ApiResponse({ status: 200, description: 'List of available slots' })
    getAvailableSlots(
        @Param('id') doctorId: number,
        @Query('date') date: string,
    ) {
        return this.doctorService.getAvailableSlots(doctorId, date);
    }
}
