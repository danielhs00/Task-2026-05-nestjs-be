import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';

@Injectable()
export class MahasiswaService {
  constructor(private prisma: PrismaService) {}

  async create(createMahasiswaDto: CreateMahasiswaDto) {
    const { mataKuliahIds, ...dataMahasiswa } = createMahasiswaDto;

    return this.prisma.mahasiswa.create({
      data: {
        ...dataMahasiswa,
        // Jika ada array ID mata kuliah, hubungkan otomatis
        mataKuliah: mataKuliahIds ? {
          connect: mataKuliahIds.map(id => ({ id }))
        } : undefined
      },
      include: {
        mataKuliah: true // Supaya hasilnya langsung menampilkan detail mata kuliah
      }
    });
  }

  async findAll() {
    return this.prisma.mahasiswa.findMany({
      include: { mataKuliah: true }
    });
  }

  async findOne(id: string) {
    return this.prisma.mahasiswa.findUnique({
      where: { id },
      include: { mataKuliah: true }
    });
  }

  async update(id: string, updateMahasiswaDto: UpdateMahasiswaDto) {
    const { mataKuliahIds, ...dataMahasiswa } = updateMahasiswaDto;

    return this.prisma.mahasiswa.update({
      where: { id },
      data: {
        ...dataMahasiswa,
        mataKuliah: mataKuliahIds ? {
          set: mataKuliahIds.map(id => ({ id })) // Menimpa relasi lama dengan yang baru
        } : undefined
      },
      include: { mataKuliah: true }
    });
  }

  async remove(id: string) {
    return this.prisma.mahasiswa.delete({
      where: { id }
    });
  }
}