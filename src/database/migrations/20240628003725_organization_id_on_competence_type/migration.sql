/*
  Warnings:

  - Added the required column `organizationId` to the `CompetenceType` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `CompetenceType` ADD COLUMN `organizationId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `CompetenceType` ADD CONSTRAINT `CompetenceType_organizationId_fkey` FOREIGN KEY (`organizationId`) REFERENCES `Organization`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
