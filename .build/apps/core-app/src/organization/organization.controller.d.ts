import { OrganizationService } from './organization.service';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
export declare class OrganizationController {
    private readonly organizationService;
    constructor(organizationService: OrganizationService);
    create(createOrganizationDto: CreateOrganizationDto): Promise<import("@prisma/client").Organization>;
    findAll(): Promise<import("@prisma/client").Organization[]>;
    findOne(id: string): Promise<import("@prisma/client").Organization>;
    update(id: string, updateOrganizationDto: UpdateOrganizationDto): string;
    remove(id: string): Promise<import("@prisma/client").Organization>;
}
