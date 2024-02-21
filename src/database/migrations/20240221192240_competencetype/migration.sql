-- AlterTable
ALTER TABLE `Competences` ADD COLUMN `competenceTypeId` INTEGER NULL;

-- CreateTable
CREATE TABLE `CompetenceType` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Competences` ADD CONSTRAINT `Competences_competenceTypeId_fkey` FOREIGN KEY (`competenceTypeId`) REFERENCES `CompetenceType`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
