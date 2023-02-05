/*
  Warnings:

  - Added the required column `roleId` to the `Competences` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Competences` ADD COLUMN `roleId` INTEGER NOT NULL;
