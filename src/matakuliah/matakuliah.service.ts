import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';

@Injectable()
export class MatakuliahService {
  // Inject PrismaService agar bisa ngobrol dengan database
  constructor(private prisma: PrismaService) {}

  async create(createMatakuliahDto: CreateMatakuliahDto) {
    return this.prisma.mataKuliah.create({
      data: createMatakuliahDto,
    });
  }

  async findAll() {
    return this.prisma.mataKuliah.findMany();
  }

  async findOne(id: string) {
    return this.prisma.mataKuliah.findUnique({
      where: { id },
    });
  }

  async update(id: string, updateMatakuliahDto: UpdateMatakuliahDto) {
    return this.prisma.mataKuliah.update({
      where: { id },
      data: updateMatakuliahDto,
    });
  }

  async remove(id: string) {
    return this.prisma.mataKuliah.delete({
      where: { id },
    });
  }
}