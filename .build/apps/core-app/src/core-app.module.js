"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoreAppModule = void 0;
const common_1 = require("@nestjs/common");
const core_app_controller_1 = require("./core-app.controller");
const core_app_service_1 = require("./core-app.service");
const organization_module_1 = require("./organization/organization.module");
const users_module_1 = require("./users/users.module");
const departments_module_1 = require("./departments/departments.module");
const roles_module_1 = require("./roles/roles.module");
const competences_module_1 = require("./competences/competences.module");
let CoreAppModule = class CoreAppModule {
};
CoreAppModule = __decorate([
    (0, common_1.Module)({
        imports: [organization_module_1.OrganizationModule, users_module_1.UsersModule, departments_module_1.DepartmentsModule, roles_module_1.RolesModule, competences_module_1.CompetencesModule],
        controllers: [core_app_controller_1.CoreAppController],
        providers: [core_app_service_1.CoreAppService],
    })
], CoreAppModule);
exports.CoreAppModule = CoreAppModule;
//# sourceMappingURL=core-app.module.js.map