import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';
import * as bcrypt from 'bcrypt';
import { Matakuliah } from 'src/matakuliah/entities/matakuliah.entity';

@Injectable()
export class MahasiswaService {
  constructor(private prisma: PrismaService) {}

  private readonly returnFields = {
    id: true,
    nim: true,
    namaLengkap: true,
    email: true,
    jurusan: true,
    role: true,
    mataKuliah: {
      select: {
        id: true,
        kodeMk: true,
        namaMk: true,
        sks: true,
      },
    },
  };

  async create(createMahasiswaDto: CreateMahasiswaDto) {
    const { mataKuliahIds, password, ...dataMahasiswa } = createMahasiswaDto;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt)

    return this.prisma.mahasiswa.create({
      data: {
        ...dataMahasiswa,
        password: hashedPassword,
        mataKuliah: mataKuliahIds ? {
          connect: mataKuliahIds.map(id => ({ id }))
        } : undefined
      },
      select: this.returnFields,
    });
  }

  async findAll() {
    return this.prisma.mahasiswa.findMany({
      select: this.returnFields,
    });
  }

  async findOne(id: string) {
    return this.prisma.mahasiswa.findUnique({
      where: { id },
      select: this.returnFields,
    });
  }

  async update(id: string, updateMahasiswaDto: UpdateMahasiswaDto) {
    console.log('payload yang masuk', updateMahasiswaDto)
    const { mataKuliahIds, password,...dataMahasiswa } = updateMahasiswaDto;

    const dataToUpdate: any = { ...dataMahasiswa};

    if (password) {
      const salt = await bcrypt.genSalt(10);
      dataToUpdate.password = await bcrypt.hash(password, salt);
    }

    if (mataKuliahIds) {
      dataToUpdate.mataKuliah = {
        set: mataKuliahIds.map(id => ({ id }))
      };
    }

    return this.prisma.mahasiswa.update({
      where: { id },
      data: dataToUpdate,
      select: this.returnFields,
    });
  }

  async remove(id: string) {
    return this.prisma.mahasiswa.delete({
      where: { id },
      select: this.returnFields,
    });
  }
}