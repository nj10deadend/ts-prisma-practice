"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
const client_1 = require("@prisma/client");
let UsersService = class UsersService {
    constructor() {
        this.prisma = new client_1.PrismaClient();
    }
    async createUser(data) {
        const userFields = this.prisma.user.fields;
        return this.prisma.user.create({ data });
    }
    async fetchAndStoreUsers() {
        const users = await this.getUsers();
        console.log('Fetched users:', users);
        for (const user of users) {
            try {
                await this.createUser({
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    username: user.username,
                });
                console.log(`User ${user.id} saved to DB`);
            }
            catch (error) {
                console.error(`Error saving user ${user.id}:`, error);
            }
        }
        console.log('All users have been processed successfully !');
        return 'Saved users to DB';
    }
    async getUsers() {
        try {
            const response = await axios_1.default.get('https://jsonplaceholder.typicode.com/users');
            console.log('response', response);
            console.log('Fetched users:', response.data);
            return response.data;
        }
        catch (error) {
            console.error('Error fetching users:', error);
        }
    }
    async findUserById(id) {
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
        }
        catch (error) {
            console.error('Error deleting users:', error);
        }
    }
    async deleteUserById(id) {
        try {
            console.log('Deleting user with id:', id);
            this.prisma.user.delete({ where: { id: Number(id) } });
            this.prisma.$disconnect();
            console.log(`User with id ${id} deleted successfully !!!`);
            return `User with id ${id} deleted successfully`;
        }
        catch (error) {
            console.error(`Error deleting user with id ${id}:`, error);
        }
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)()
], UsersService);
//# sourceMappingURL=users.service.js.map