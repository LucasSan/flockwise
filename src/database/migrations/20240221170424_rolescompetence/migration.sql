/*
  Warnings:

  - You are about to drop the column `roleId` on the `Competences` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `Competences` DROP FOREIGN KEY `Competences_roleId_fkey`;

-- AlterTable
ALTER TABLE `Competences` DROP COLUMN `roleId`;

-- CreateTable
CREATE TABLE `RolesCompetence` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `roleId` INTEGER NOT NULL,
    `competenceId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `RolesCompetence` ADD CONSTRAINT `RolesCompetence_roleId_fkey` FOREIGN KEY (`roleId`) REFERENCES `Roles`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `RolesCompetence` ADD CONSTRAINT `RolesCompetence_competenceId_fkey` FOREIGN KEY (`competenceId`) REFERENCES `Competences`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
