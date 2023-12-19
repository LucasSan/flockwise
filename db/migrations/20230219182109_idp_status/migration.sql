-- CreateTable
CREATE TABLE `UserIDP` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `evaluationCycleId` INTEGER NULL,
    `competenceId` INTEGER NULL,
    `itemCompetenceId` INTEGER NULL,
    `description` VARCHAR(191) NOT NULL,
    `startDate` DATETIME(3) NOT NULL,
    `endDate` DATETIME(3) NOT NULL,
    `progress` INTEGER NOT NULL,
    `statusId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `IDPStatus` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `UserIDP` ADD CONSTRAINT `UserIDP_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserIDP` ADD CONSTRAINT `UserIDP_evaluationCycleId_fkey` FOREIGN KEY (`evaluationCycleId`) REFERENCES `EvaluationCycle`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserIDP` ADD CONSTRAINT `UserIDP_competenceId_fkey` FOREIGN KEY (`competenceId`) REFERENCES `Competences`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserIDP` ADD CONSTRAINT `UserIDP_itemCompetenceId_fkey` FOREIGN KEY (`itemCompetenceId`) REFERENCES `ItemCompetences`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserIDP` ADD CONSTRAINT `UserIDP_statusId_fkey` FOREIGN KEY (`statusId`) REFERENCES `IDPStatus`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
