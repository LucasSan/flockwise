import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma.service';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createUserDto: CreateUserDto): Promise<import("@prisma/client").User>;
    findAll(): Promise<import("@prisma/client").User[]>;
    findOne(id: number): Promise<import("@prisma/client").User>;
    update(id: number, updateUserDto: UpdateUserDto): string;
    remove(id: number): Promise<import("@prisma/client").User>;
}
