/*
  Warnings:

  - You are about to alter the column `name` on the `CompetenceType` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(60)`.
  - You are about to alter the column `name` on the `Competences` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(60)`.
  - You are about to alter the column `name` on the `Department` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(60)`.
  - You are about to alter the column `level` on the `Department` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(60)`.
  - You are about to alter the column `name` on the `User` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(150)`.
  - You are about to alter the column `email` on the `User` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `VarChar(150)`.

*/
-- AlterTable
ALTER TABLE `CompetenceType` MODIFY `name` VARCHAR(60) NOT NULL;

-- AlterTable
ALTER TABLE `Competences` MODIFY `name` VARCHAR(60) NOT NULL;

-- AlterTable
ALTER TABLE `Department` MODIFY `name` VARCHAR(60) NOT NULL,
    MODIFY `level` VARCHAR(60) NOT NULL;

-- AlterTable
ALTER TABLE `User` MODIFY `name` VARCHAR(150) NOT NULL,
    MODIFY `email` VARCHAR(150) NOT NULL;

-- AddForeignKey
ALTER TABLE `UserScore` ADD CONSTRAINT `UserScore_evaluationCycleId_fkey` FOREIGN KEY (`evaluationCycleId`) REFERENCES `EvaluationCycle`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
