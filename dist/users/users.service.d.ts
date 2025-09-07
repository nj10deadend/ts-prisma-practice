export declare class UsersService {
    private prisma;
    createUser(data: any): Promise<{
        id: number;
        name: string;
        email: string;
        username: string;
    }>;
    fetchAndStoreUsers(): Promise<string>;
    getUsers(): Promise<any>;
    findUserById(id: string): Promise<{
        id: number;
        name: string;
        email: string;
        username: string;
    }>;
    getUsersFromDB(): Promise<{
        id: number;
        name: string;
        email: string;
        username: string;
    }[]>;
    deleteAllUsers(): Promise<string>;
    deleteUserById(id: string): Promise<string>;
}
