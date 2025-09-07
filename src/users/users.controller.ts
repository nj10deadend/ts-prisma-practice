import { Controller, Delete, Get, Param, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { Request } from 'express';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('')
  async findAll(@Req() req: Request) {
    // console.log(`Request received at /users ${req}`, req);
    return this.usersService.getUsersFromDB();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.usersService.findUserById(id);
  }

  @Get('fetch-and-store')
  async fetchAndStore() {
    return this.usersService.fetchAndStoreUsers();
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    console.log('Deleting user with id:', id);
    // return this.usersService.deleteAllUsers();
    return this.usersService.deleteUserById(id);
  }
}
