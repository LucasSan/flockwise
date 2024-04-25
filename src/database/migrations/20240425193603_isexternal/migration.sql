/*
  Warnings:

  - A unique constraint covering the columns `[userId,leaderId,evaluationCycleId]` on the table `UserLeader` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId,pairId,evaluationCycleId]` on the table `UserPairs` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `User` ADD COLUMN `isExternal` BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX `UserLeader_userId_leaderId_evaluationCycleId_key` ON `UserLeader`(`userId`, `leaderId`, `evaluationCycleId`);

-- CreateIndex
CREATE UNIQUE INDEX `UserPairs_userId_pairId_evaluationCycleId_key` ON `UserPairs`(`userId`, `pairId`, `evaluationCycleId`);
