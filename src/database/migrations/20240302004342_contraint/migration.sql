/*
  Warnings:

  - A unique constraint covering the columns `[userId,evaluatorId,evaluationCycleId]` on the table `Evaluation` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `EvaluationItemCompetences` DROP FOREIGN KEY `EvaluationItemCompetences_evaluationId_fkey`;

-- CreateIndex
CREATE UNIQUE INDEX `Evaluation_userId_evaluatorId_evaluationCycleId_key` ON `Evaluation`(`userId`, `evaluatorId`, `evaluationCycleId`);

-- AddForeignKey
ALTER TABLE `EvaluationItemCompetences` ADD CONSTRAINT `EvaluationItemCompetences_evaluationId_fkey` FOREIGN KEY (`evaluationId`) REFERENCES `Evaluation`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
