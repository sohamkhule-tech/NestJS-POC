import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './createuser.dto.js';
export class UpdateUserDto extends PartialType(CreateUserDto) {}