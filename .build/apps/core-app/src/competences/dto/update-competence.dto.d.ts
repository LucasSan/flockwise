import { CreateCompetenceDto } from './create-competence.dto';
declare const UpdateCompetenceDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateCompetenceDto>>;
export declare class UpdateCompetenceDto extends UpdateCompetenceDto_base {
    name: string;
}
export {};
