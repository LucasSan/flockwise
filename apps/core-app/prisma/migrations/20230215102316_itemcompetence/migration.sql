/*
  Warnings:

  - You are about to drop the column `weight` on the `ItemCompetences` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `ItemCompetences` DROP COLUMN `weight`,
    ADD COLUMN `autoWeight` INTEGER NULL,
    ADD COLUMN `leaderWeight` INTEGER NULL,
    ADD COLUMN `pairsWeight` INTEGER NULL;
