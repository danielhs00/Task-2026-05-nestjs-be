import { Injectable, UnauthorizedException, BadGatewayException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import passport from 'passport';
import { access } from 'fs';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private userService: UsersService,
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

    let user: any = await this.userService.findByEmail(email);
    let isMahasiswa = false;

    if (!user) {
      const mahasiswa = await this.prisma.mahasiswa.findUnique({ where: { email } });
      if (mahasiswa) {
        user = {
          id: mahasiswa.id as any, 
          name: mahasiswa.namaLengkap,
          email: mahasiswa.email,
          password: mahasiswa.password,
          role: mahasiswa.role,
          
        };
        isMahasiswa = true;
      }
    }

    if (!user) {
      throw new UnauthorizedException('Email atau password salah brow!');
    }

    const isPasswordMatching = await bcrypt.compare(password, user.password);
    if (!isPasswordMatching) {
      throw new UnauthorizedException('Email atau password salah brow!');
    }

    const payload = { sub: user.id, email: user.email, role: user.role };

    return {
      status: 'success',
      message: 'Login Berhasil',
      token: await this.jwtService.signAsync(payload),
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      },
    };
  }



}
