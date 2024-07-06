/*
  Warnings:

  - You are about to drop the column `statusId` on the `UserIDP` table. All the data in the column will be lost.
  - You are about to drop the `IDPStatus` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[organizationId]` on the table `OrganizationConfig` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `createdByUserId` to the `UserIDP` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `UserIDP` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `UserIDP` DROP FOREIGN KEY `UserIDP_statusId_fkey`;

-- AlterTable
ALTER TABLE `UserIDP` DROP COLUMN `statusId`,
    ADD COLUMN `createdByUserId` INTEGER NOT NULL,
    ADD COLUMN `status` ENUM('PENDING_APPROVAL', 'TO_DO', 'IN_PROGRESS', 'DONE') NOT NULL;

-- DropTable
DROP TABLE `IDPStatus`;

-- CreateIndex
CREATE UNIQUE INDEX `OrganizationConfig_organizationId_key` ON `OrganizationConfig`(`organizationId`);
