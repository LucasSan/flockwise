/*
  Warnings:

  - You are about to drop the column `score` on the `EvaluationItemCompetences` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `EvaluationItemCompetences` DROP COLUMN `score`,
    ADD COLUMN `scoreRangeId` INTEGER NULL;

-- CreateTable
CREATE TABLE `ScoreRange` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `score` INTEGER NOT NULL,
    `organizationId` INTEGER NOT NULL,
    `evaluationCycleId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_scoreRange` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_scoreRange_AB_unique`(`A`, `B`),
    INDEX `_scoreRange_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ScoreRange` ADD CONSTRAINT `ScoreRange_organizationId_fkey` FOREIGN KEY (`organizationId`) REFERENCES `Organization`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EvaluationItemCompetences` ADD CONSTRAINT `EvaluationItemCompetences_scoreRangeId_fkey` FOREIGN KEY (`scoreRangeId`) REFERENCES `ScoreRange`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_scoreRange` ADD CONSTRAINT `_scoreRange_A_fkey` FOREIGN KEY (`A`) REFERENCES `EvaluationCycle`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_scoreRange` ADD CONSTRAINT `_scoreRange_B_fkey` FOREIGN KEY (`B`) REFERENCES `ScoreRange`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
