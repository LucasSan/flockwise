"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCompetenceDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_competence_dto_1 = require("./create-competence.dto");
class UpdateCompetenceDto extends (0, mapped_types_1.PartialType)(create_competence_dto_1.CreateCompetenceDto) {
}
exports.UpdateCompetenceDto = UpdateCompetenceDto;
//# sourceMappingURL=update-competence.dto.js.map