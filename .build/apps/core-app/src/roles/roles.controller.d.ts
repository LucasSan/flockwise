import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
export declare class RolesController {
    private readonly rolesService;
    constructor(rolesService: RolesService);
    create(createUserDto: CreateRoleDto): Promise<import("@prisma/client").Roles>;
    findAll(): Promise<import("@prisma/client").Roles[]>;
    findOne(id: string): Promise<import("@prisma/client").Roles>;
    update(id: string, updateRoleDto: UpdateRoleDto): string;
    remove(id: string): Promise<import("@prisma/client").Roles>;
}
