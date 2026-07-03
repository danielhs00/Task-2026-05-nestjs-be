import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail({}, { message: 'Format email tidak valid'})
    @IsNotEmpty()
    email: string;

    @IsString()
    @MinLength(6, { message: 'Password minimal 6 karakter'})
    password: string;
}
