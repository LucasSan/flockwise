/*
  Warnings:

  - You are about to drop the column `partialFinalScore` on the `Evaluation` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `Evaluation` DROP COLUMN `partialFinalScore`;

-- CreateTable
CREATE TABLE `UserScore` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `evaluatedId` INTEGER NOT NULL,
    `evaluationCycleId` INTEGER NOT NULL,
    `autoScore` DECIMAL(65, 30) NULL,
    `leaderScore` DECIMAL(65, 30) NULL,
    `avgAutoLeaderScore` DECIMAL(65, 30) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
