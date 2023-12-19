/*
  Warnings:

  - You are about to drop the column `avgAutoLeaderScore` on the `UserScore` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `UserScore` DROP COLUMN `avgAutoLeaderScore`,
    ADD COLUMN `firstFinalScore` DECIMAL(65, 30) NULL;
