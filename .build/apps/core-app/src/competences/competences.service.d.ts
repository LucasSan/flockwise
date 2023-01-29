import { CreateCompetenceDto } from './dto/create-competence.dto';
import { UpdateCompetenceDto } from './dto/update-competence.dto';
import { PrismaService } from '../prisma.service';
export declare class CompetencesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createCompetenceDto: CreateCompetenceDto): Promise<import("@prisma/client").Competences>;
    findAll(): Promise<import("@prisma/client").Competences[]>;
    findOne(id: number): Promise<import("@prisma/client").Competences>;
    update(id: number, updateCompetenceDto: UpdateCompetenceDto): string;
    remove(id: number): Promise<import("@prisma/client").Competences>;
}
