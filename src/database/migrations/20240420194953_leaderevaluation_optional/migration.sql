-- DropForeignKey
ALTER TABLE `UserLeader` DROP FOREIGN KEY `UserLeader_evaluationCycleId_fkey`;

-- DropForeignKey
ALTER TABLE `UserPairs` DROP FOREIGN KEY `UserPairs_evaluationCycleId_fkey`;

-- AlterTable
ALTER TABLE `UserLeader` MODIFY `evaluationCycleId` INTEGER NULL;

-- AlterTable
ALTER TABLE `UserPairs` MODIFY `evaluationCycleId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `UserLeader` ADD CONSTRAINT `UserLeader_evaluationCycleId_fkey` FOREIGN KEY (`evaluationCycleId`) REFERENCES `EvaluationCycle`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserPairs` ADD CONSTRAINT `UserPairs_evaluationCycleId_fkey` FOREIGN KEY (`evaluationCycleId`) REFERENCES `EvaluationCycle`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
