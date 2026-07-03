import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  async register(createUserDto: CreateUserDto) {
    const { name, email, password } = createUserDto;

    const userExist = await this.prisma.user.findUnique({ where: { email} });
    if (userExist) {
      throw new ConflictException('Email sudah digunakan');
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'USER'
      },
    });

    return {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    };
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: {email} });
  }

  async findAll() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });
  }

}
