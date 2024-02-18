/*
  Warnings:

  - You are about to drop the column `evaluationCycleId` on the `UserIDP` table. All the data in the column will be lost.
  - You are about to drop the column `itemCompetenceId` on the `UserIDP` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `UserIDP` DROP FOREIGN KEY `UserIDP_evaluationCycleId_fkey`;

-- DropForeignKey
ALTER TABLE `UserIDP` DROP FOREIGN KEY `UserIDP_itemCompetenceId_fkey`;

-- AlterTable
ALTER TABLE `EvaluationType` MODIFY `name` ENUM('AUTO', 'LEADER', 'PAIR', 'FEEDBACK') NOT NULL;

-- AlterTable
ALTER TABLE `UserIDP` DROP COLUMN `evaluationCycleId`,
    DROP COLUMN `itemCompetenceId`;

-- AddForeignKey
ALTER TABLE `UserScore` ADD CONSTRAINT `UserScore_evaluatedId_fkey` FOREIGN KEY (`evaluatedId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
