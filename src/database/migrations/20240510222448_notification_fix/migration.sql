/*
  Warnings:

  - You are about to drop the column `enabled` on the `MessageType` table. All the data in the column will be lost.
  - You are about to alter the column `name` on the `MessageType` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(2))`.

*/
-- AlterTable
ALTER TABLE `MessageTemplate` MODIFY `subject` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `MessageType` DROP COLUMN `enabled`,
    MODIFY `name` ENUM('EMAIL', 'SMS', 'PUSH') NOT NULL;
