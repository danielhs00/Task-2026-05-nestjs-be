export class CreateMahasiswaDto {
  nim: string;
  namaLengkap: string;
  email: string;
  password: string;
  jurusan: string;
  mataKuliahIds?: string[]; // Array string untuk menampung ID Mata Kuliah (UUID)
}