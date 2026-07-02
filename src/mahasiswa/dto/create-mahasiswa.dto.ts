import { IsArray, IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateMahasiswaDto {
  @IsString()
  @IsNotEmpty({ message: 'nim tidak boleh kosong'})
  nim: string;

  @IsString()
  @IsNotEmpty({ message: 'nama tidak boleh kosong'})
  namaLengkap: string;

  @IsEmail({}, {message: 'Format email tidak valid'})
  @IsNotEmpty({ message: 'email tidak boleh kosong'})
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'password tidak boleh kosong'})
  password: string;

  @IsString()
  @IsNotEmpty({ message: 'jurusan tidak boleh kosong'})
  jurusan: string;

  @IsOptional()
  @IsArray({ message: 'mataKuliahIds harus berupa array of string'})
  @IsString({ each: true })
  mataKuliahIds?: string[];
}