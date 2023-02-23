/*
  Warnings:

  - You are about to drop the `UserPermissions` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `UserPermissions` DROP FOREIGN KEY `UserPermissions_permissionId_fkey`;

-- DropForeignKey
ALTER TABLE `UserPermissions` DROP FOREIGN KEY `UserPermissions_userId_fkey`;

-- DropTable
DROP TABLE `UserPermissions`;

-- CreateTable
CREATE TABLE `PerfilPermissions` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `perfilId` INTEGER NOT NULL,
    `permissionId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `PerfilPermissions` ADD CONSTRAINT `PerfilPermissions_perfilId_fkey` FOREIGN KEY (`perfilId`) REFERENCES `UserPerfil`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PerfilPermissions` ADD CONSTRAINT `PerfilPermissions_permissionId_fkey` FOREIGN KEY (`permissionId`) REFERENCES `Permissions`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
