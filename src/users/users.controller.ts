import {Controller, Delete, Get, Patch, Post, Put, Param, Body, ParseIntPipe,} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/createuser.dto.js';
import { UpdateUserDto } from './dto/updateuser.dto.js';

@Controller('users')
export class UsersController {

    constructor(private readonly userService: UsersService) {}

    @Get()
    findAll() {
        return this.userService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.userService.findOne(id);
    }

    @Post()
    create(@Body() user: CreateUserDto) {
        return this.userService.create(user);
    }

    @Put(':id')
    replace(
        @Param('id', ParseIntPipe) id: number,
        @Body() user: CreateUserDto,
    ) {
        return this.userService.replace(id, user);
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() user: UpdateUserDto,
    ) {
        return this.userService.update(id, user);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.userService.delete(id);
    }
}