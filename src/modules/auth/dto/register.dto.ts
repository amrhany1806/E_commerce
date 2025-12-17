import { IsDate, IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";
import { Transform } from "class-transformer";
export class RegisterDTO {

    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    @MaxLength(20)
    userName: string;

    @IsString()
    password: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;
    @Transform(({ value }) => {
        let data = new Date(value);
        return data;
    })
    @IsDate()
    dob: Date;
}
