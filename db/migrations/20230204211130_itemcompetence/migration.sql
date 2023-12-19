-- CreateTable
CREATE TABLE `ItemCompetences` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `weight` INTEGER NOT NULL,
    `competenceId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ItemCompetences` ADD CONSTRAINT `ItemCompetences_competenceId_fkey` FOREIGN KEY (`competenceId`) REFERENCES `Competences`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
