import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Put } from '@nestjs/common';
import { MatakuliahService } from './matakuliah.service';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard'; 
import { RolesGuard } from 'src/auth/roles.guard';       
import { Roles } from 'src/auth/roles.decorator';        
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';  

@ApiTags('Mata Kuliah')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('matakuliah')
export class MatakuliahController {
  constructor(private readonly matakuliahService: MatakuliahService) {}

  @Roles('ADMIN')
  @Post()
  create(@Body() createMatakuliahDto: CreateMatakuliahDto) {
    return this.matakuliahService.create(createMatakuliahDto);
  }

  @Get() 
  findAll() {
    return this.matakuliahService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.matakuliahService.findOne(id);
  }

  @Roles('ADMIN') 
  @Put(':id')
  update(@Param('id') id: string, @Body() updateMatakuliahDto: UpdateMatakuliahDto) {
    return this.matakuliahService.update(id, updateMatakuliahDto);
  }

  @Roles('ADMIN') 
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.matakuliahService.remove(id);
  }
}