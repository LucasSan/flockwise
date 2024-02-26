-- DropForeignKey
ALTER TABLE `ScoreRangeEvaluationCycle` DROP FOREIGN KEY `ScoreRangeEvaluationCycle_evaluationCycleId_fkey`;

-- AddForeignKey
ALTER TABLE `ScoreRangeEvaluationCycle` ADD CONSTRAINT `ScoreRangeEvaluationCycle_evaluationCycleId_fkey` FOREIGN KEY (`evaluationCycleId`) REFERENCES `EvaluationCycle`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
