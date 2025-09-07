import { UsersService } from './users.service';
import { Request } from 'express';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(req: Request): Promise<{
        id: number;
        name: string;
        email: string;
        username: string;
    }[]>;
    findOne(id: string): Promise<{
        id: number;
        name: string;
        email: string;
        username: string;
    }>;
    fetchAndStore(): Promise<string>;
    deleteUser(id: string): Promise<string>;
}
