/*
  Warnings:

  - You are about to drop the column `evaluationCycleId` on the `ScoreRange` table. All the data in the column will be lost.
  - You are about to drop the `_scoreRange` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `_scoreRange` DROP FOREIGN KEY `_scoreRange_A_fkey`;

-- DropForeignKey
ALTER TABLE `_scoreRange` DROP FOREIGN KEY `_scoreRange_B_fkey`;

-- AlterTable
ALTER TABLE `ScoreRange` DROP COLUMN `evaluationCycleId`,
    ADD COLUMN `scoreName` VARCHAR(191) NOT NULL DEFAULT 'Score';

-- DropTable
DROP TABLE `_scoreRange`;

-- CreateTable
CREATE TABLE `ScoreRangeEvaluationCycle` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `scoreRangeId` INTEGER NOT NULL,
    `evaluationCycleId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ScoreRangeEvaluationCycle` ADD CONSTRAINT `ScoreRangeEvaluationCycle_scoreRangeId_fkey` FOREIGN KEY (`scoreRangeId`) REFERENCES `ScoreRange`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ScoreRangeEvaluationCycle` ADD CONSTRAINT `ScoreRangeEvaluationCycle_evaluationCycleId_fkey` FOREIGN KEY (`evaluationCycleId`) REFERENCES `EvaluationCycle`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
