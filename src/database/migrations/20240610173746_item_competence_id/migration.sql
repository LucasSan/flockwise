-- AlterTable
ALTER TABLE `RolesCompetence` ADD COLUMN `itemCompetenceId` INTEGER NOT NULL DEFAULT 0;

-- AddForeignKey
ALTER TABLE `RolesCompetence` ADD CONSTRAINT `RolesCompetence_itemCompetenceId_fkey` FOREIGN KEY (`itemCompetenceId`) REFERENCES `ItemCompetences`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
