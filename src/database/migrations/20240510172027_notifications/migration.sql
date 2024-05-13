/*
  Warnings:

  - You are about to drop the column `organizationId` on the `MessageTemplate` table. All the data in the column will be lost.
  - Added the required column `name` to the `MessageTemplate` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `MessageTemplate` DROP FOREIGN KEY `MessageTemplate_organizationId_fkey`;

-- AlterTable
ALTER TABLE `MessageTemplate` DROP COLUMN `organizationId`,
    ADD COLUMN `name` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `MessageTemplateOrganization` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `messageTemplateId` INTEGER NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `organizationId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `MessageTemplateOrganization` ADD CONSTRAINT `MessageTemplateOrganization_messageTemplateId_fkey` FOREIGN KEY (`messageTemplateId`) REFERENCES `MessageTemplate`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `MessageTemplateOrganization` ADD CONSTRAINT `MessageTemplateOrganization_organizationId_fkey` FOREIGN KEY (`organizationId`) REFERENCES `Organization`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
