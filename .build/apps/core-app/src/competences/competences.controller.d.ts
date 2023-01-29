import { CompetencesService } from './competences.service';
import { CreateCompetenceDto } from './dto/create-competence.dto';
import { UpdateCompetenceDto } from './dto/update-competence.dto';
export declare class CompetencesController {
    private readonly competencesService;
    constructor(competencesService: CompetencesService);
    create(createCompetenceDto: CreateCompetenceDto): Promise<import("@prisma/client").Competences>;
    findAll(): Promise<import("@prisma/client").Competences[]>;
    findOne(id: string): Promise<import("@prisma/client").Competences>;
    update(id: string, updateCompetenceDto: UpdateCompetenceDto): string;
    remove(id: string): Promise<import("@prisma/client").Competences>;
}
