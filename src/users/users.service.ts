import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { PrismaClient } from '@prisma/client';


@Injectable()
export class UsersService {
  private prisma = new PrismaClient();

  async createUser(data: any) {
    const userFields = this.prisma.user.fields;
    // if 
    return this.prisma.user.create({ data });
  }

  async fetchAndStoreUsers() {
    // TODO: Fetch from API and save to DB using Prisma
    const users = await this.getUsers();
    console.log('Fetched users:', users);

    // save users to DB
    for (const user of users) {
      try {
        await this.createUser({
          id: user.id,
          name: user.name,
          email: user.email,
          username: user.username,
        });
        console.log(`User ${user.id} saved to DB`);
      } catch (error) {
        console.error(`Error saving user ${user.id}:`, error);
      }
    }
    console.log('All users have been processed successfully !');

    return 'Saved users to DB';
  }

  async getUsers() {
    // TODO: Fetch users from DB
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      console.log('response', response);
      console.log('Fetched users:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
    }
    // return [];
  }

  async findUserById(id: string) {
    return this.prisma.user.findUnique({ where: { id: Number(id) } });
  }

  async getUsersFromDB() {
    return this.prisma.user.findMany();
  }

  async deleteAllUsers() {
    try {
      this.prisma.user.deleteMany();
      console.log('Deleted all users from DB');
      return 'Deleted all users from DB';
    } catch (error) {
      console.error('Error deleting users:', error);
    }
    // return 'Deleted all users from DB';
  }

  async deleteUserById(id: string) {
    try {
      console.log('Deleting user with id:', id);
      this.prisma.user.delete({ where: { id: Number(id) } });
      this.prisma.$disconnect();
      console.log(`User with id ${id} deleted successfully !!!`);
      return `User with id ${id} deleted successfully`;
    } catch (error) {
      console.error(`Error deleting user with id ${id}:`, error);
    }
  }
}
