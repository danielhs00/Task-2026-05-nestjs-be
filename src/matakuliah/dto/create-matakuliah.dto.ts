import { IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateMatakuliahDto {
  @IsString()
  @IsNotEmpty({ message: 'Kode MK tidak boleh kosong' })
  kodeMk: string;

  @IsString()
  @IsNotEmpty({ message: 'Nama MK tidak boleh kosong' })
  namaMk: string;

  @IsNumber()
  @Min(1, { message: 'SKS minimal harus 1'})
  sks: number;
}