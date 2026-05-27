-- CreateTable
CREATE TABLE `TalentMatrixPosition` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `evaluationCycleId` INTEGER NOT NULL,
    `performanceLevel` INTEGER NOT NULL,
    `potentialLevel` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `TalentMatrixPosition_userId_evaluationCycleId_key`(`userId`, `evaluationCycleId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `TalentMatrixPosition` ADD CONSTRAINT `TalentMatrixPosition_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TalentMatrixPosition` ADD CONSTRAINT `TalentMatrixPosition_evaluationCycleId_fkey` FOREIGN KEY (`evaluationCycleId`) REFERENCES `EvaluationCycle`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
