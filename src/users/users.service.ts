import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/createuser.dto.js';
import { UpdateUserDto } from './dto/updateuser.dto.js';
import { User } from './entities/users.entity.js';
import { ResponseUtil } from '../common/utils/response.utils.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // Find all users - Multiple objects response
  async findAll() {
    const users = await this.userRepository.find();

    return ResponseUtil.successList(
      'Users fetched successfully',
      users,
    );
  }

  // Find a user by ID - Single object response
  async findOne(id: number) {
    const user = await this.userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return ResponseUtil.success(
      'User fetched successfully',
      user,
    );
  }

  // Create a new user - Single object response
  async create(user: CreateUserDto) {
    const newUser = this.userRepository.create(user);

    const savedUser = await this.userRepository.save(newUser);

    return ResponseUtil.success(
      'User created successfully',
      savedUser,
    );
  }

  // Partially update an existing user (PATCH)
  async update(id: number, user: UpdateUserDto) {
    const existingUser = await this.userRepository.findOneBy({ id });

    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    const updatedUser = this.userRepository.merge(existingUser, user);

    const savedUser = await this.userRepository.save(updatedUser);

    return ResponseUtil.success(
      'User updated successfully',
      savedUser,
    );
  }

  // Delete an existing user
  async delete(id: number) {
    const existingUser = await this.userRepository.findOneBy({ id });

    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    await this.userRepository.remove(existingUser);

    return ResponseUtil.success(
      'User deleted successfully',
      null,
    );
  }

  // Replace an existing user (PUT)
  async replace(id: number, user: CreateUserDto) {
    const existingUser = await this.userRepository.findOneBy({ id });

    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    const updatedUser = this.userRepository.merge(existingUser, user);

    const savedUser = await this.userRepository.save(updatedUser);

    return ResponseUtil.success(
      'User replaced successfully',
      savedUser,
    );
  }
}
