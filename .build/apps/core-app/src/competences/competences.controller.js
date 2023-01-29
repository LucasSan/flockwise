"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompetencesController = void 0;
const common_1 = require("@nestjs/common");
const competences_service_1 = require("./competences.service");
const create_competence_dto_1 = require("./dto/create-competence.dto");
const update_competence_dto_1 = require("./dto/update-competence.dto");
let CompetencesController = class CompetencesController {
    constructor(competencesService) {
        this.competencesService = competencesService;
    }
    create(createCompetenceDto) {
        return this.competencesService.create(createCompetenceDto);
    }
    findAll() {
        return this.competencesService.findAll();
    }
    findOne(id) {
        return this.competencesService.findOne(+id);
    }
    update(id, updateCompetenceDto) {
        return this.competencesService.update(+id, updateCompetenceDto);
    }
    remove(id) {
        return this.competencesService.remove(+id);
    }
};
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_competence_dto_1.CreateCompetenceDto]),
    __metadata("design:returntype", void 0)
], CompetencesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CompetencesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CompetencesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_competence_dto_1.UpdateCompetenceDto]),
    __metadata("design:returntype", void 0)
], CompetencesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CompetencesController.prototype, "remove", null);
CompetencesController = __decorate([
    (0, common_1.Controller)('competences'),
    __metadata("design:paramtypes", [competences_service_1.CompetencesService])
], CompetencesController);
exports.CompetencesController = CompetencesController;
//# sourceMappingURL=competences.controller.js.map