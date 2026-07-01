import { Module, Global } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Membuat modul ini bisa diakses di mana saja tanpa perlu import berulang kali
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}