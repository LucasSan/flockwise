-- AlterTable
ALTER TABLE `EvaluationCycle` ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE `ScoreRange` ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true,
    ALTER COLUMN `scoreName` DROP DEFAULT;

-- AlterTable
ALTER TABLE `ScoreRangeEvaluationCycle` ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true;
