import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { MahasiswaModule } from './mahasiswa/mahasiswa.module';
import { MatakuliahModule } from './matakuliah/matakuliah.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';

@Module({
  imports: [ ConfigModule.forRoot({ isGlobal: true }), PrismaModule, MahasiswaModule, MatakuliahModule, AuthModule, UsersModule,],
})
export class AppModule {}
