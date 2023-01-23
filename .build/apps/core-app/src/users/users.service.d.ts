import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersService {
    create(createUserDto: CreateUserDto): Promise<import("@prisma/client").User>;
    findAll(): Promise<import("@prisma/client").User[]>;
    findOne(id: number): Promise<import("@prisma/client").User>;
    update(id: number, updateUserDto: UpdateUserDto): string;
    remove(id: number): Promise<import("@prisma/client").User>;
}
