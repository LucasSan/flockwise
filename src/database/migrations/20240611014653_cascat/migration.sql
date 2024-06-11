-- DropForeignKey
ALTER TABLE `RolesItemCompetence` DROP FOREIGN KEY `RolesItemCompetence_itemCompetenceId_fkey`;

-- DropForeignKey
ALTER TABLE `RolesItemCompetence` DROP FOREIGN KEY `RolesItemCompetence_rolesCompetenceId_fkey`;

-- AddForeignKey
ALTER TABLE `RolesItemCompetence` ADD CONSTRAINT `RolesItemCompetence_rolesCompetenceId_fkey` FOREIGN KEY (`rolesCompetenceId`) REFERENCES `RolesCompetence`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `RolesItemCompetence` ADD CONSTRAINT `RolesItemCompetence_itemCompetenceId_fkey` FOREIGN KEY (`itemCompetenceId`) REFERENCES `ItemCompetences`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
