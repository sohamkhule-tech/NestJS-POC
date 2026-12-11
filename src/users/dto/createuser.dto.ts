import {IsEmail, IsString, MinLength, IsInt, Min} from 'class-validator';

export class CreateUserDto
{

@IsString()
@MinLength(3)
name: string;

@IsEmail()
@IsString()
@MinLength(3)
email: string;

@IsInt()
@Min(1)
age: number;

}
