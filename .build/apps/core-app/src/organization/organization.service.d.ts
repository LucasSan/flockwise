import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
export declare class OrganizationService {
    create(createOrganizationDto: CreateOrganizationDto): Promise<import("@prisma/client").Organization>;
    findAll(): Promise<import("@prisma/client").Organization[]>;
    findOne(id: number): Promise<import("@prisma/client").Organization>;
    update(id: number, updateOrganizationDto: UpdateOrganizationDto): string;
    remove(id: number): Promise<import("@prisma/client").Organization>;
}
