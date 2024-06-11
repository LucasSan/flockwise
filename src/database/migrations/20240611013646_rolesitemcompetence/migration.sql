/*
  Warnings:

  - You are about to drop the column `itemCompetenceId` on the `RolesCompetence` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `RolesCompetence` DROP FOREIGN KEY `RolesCompetence_itemCompetenceId_fkey`;

-- AlterTable
ALTER TABLE `RolesCompetence` DROP COLUMN `itemCompetenceId`;

-- CreateTable
CREATE TABLE `RolesItemCompetence` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `rolesCompetenceId` INTEGER NOT NULL,
    `itemCompetenceId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `RolesItemCompetence` ADD CONSTRAINT `RolesItemCompetence_rolesCompetenceId_fkey` FOREIGN KEY (`rolesCompetenceId`) REFERENCES `RolesCompetence`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `RolesItemCompetence` ADD CONSTRAINT `RolesItemCompetence_itemCompetenceId_fkey` FOREIGN KEY (`itemCompetenceId`) REFERENCES `ItemCompetences`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
