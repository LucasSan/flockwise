import { PrismaService } from '../prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
export declare class RolesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createRoleDto: CreateRoleDto): Promise<import("@prisma/client").Roles>;
    findAll(): Promise<import("@prisma/client").Roles[]>;
    findOne(id: number): Promise<import("@prisma/client").Roles>;
    update(id: number, updateRoleDto: UpdateRoleDto): string;
    remove(id: number): Promise<import("@prisma/client").Roles>;
}
