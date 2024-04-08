-- DropForeignKey
ALTER TABLE `PerfilPermissions` DROP FOREIGN KEY `PerfilPermissions_perfilId_fkey`;

-- AlterTable
ALTER TABLE `User` ADD COLUMN `isFirstLogin` BOOLEAN NOT NULL DEFAULT true;

-- AddForeignKey
ALTER TABLE `PerfilPermissions` ADD CONSTRAINT `PerfilPermissions_perfilId_fkey` FOREIGN KEY (`perfilId`) REFERENCES `UserPerfil`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
