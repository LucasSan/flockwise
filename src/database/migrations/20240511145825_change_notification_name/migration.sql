/*
  Warnings:

  - You are about to alter the column `name` on the `MessageTemplate` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(3))`.

*/
-- AlterTable
ALTER TABLE `MessageTemplate` MODIFY `name` ENUM('NEW_FEEDBACK', 'NEW_EVALUATION', 'NEW_DEVELOPMENT_PLAN') NOT NULL;
