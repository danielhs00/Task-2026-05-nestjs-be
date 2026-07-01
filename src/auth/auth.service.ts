import { Injectable, UnauthorizedException, BadGatewayException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import passport from 'passport';
import { access } from 'fs';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) { }

  async register(registerDto: RegisterDto) {
    const { email, password, ...rest } = registerDto;

    const userExist = await this.prisma.mahasiswa.findUnique({
      where: { email },
    });

    if (userExist) {
      throw new BadRequestException('Email sudah digunakan');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    return this.prisma.mahasiswa.create({
      data: {
        ...rest,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        nim: true,
        namaLengkap: true,
        email: true,
        role: true,
      },
    });
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const mahasiswa = await this.prisma.mahasiswa.findUnique({
      where: { email },
    });

    if (!mahasiswa) {
      throw new UnauthorizedException('Email atau password salah!');
    }

    const isPasswordValid = await bcrypt.compare(password, mahasiswa.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Email atau password salah');
    }

    const payload = {
      sub: mahasiswa.id,
      email: mahasiswa.email,
      role: mahasiswa.role
    };

    return {
      message: 'Login berhasil',
      access_token: await this.jwtService.signAsync(payload),
    };
  }



}
