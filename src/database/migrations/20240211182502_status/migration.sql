/*
  Warnings:

  - You are about to drop the column `statusId` on the `Evaluation` table. All the data in the column will be lost.
  - You are about to drop the `EvaluationStatus` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `status` to the `Evaluation` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `Evaluation` DROP FOREIGN KEY `Evaluation_statusId_fkey`;

-- AlterTable
ALTER TABLE `Evaluation` DROP COLUMN `statusId`,
    ADD COLUMN `status` ENUM('COMPLETED', 'IN_PROGRESS', 'PENDING') NOT NULL;

-- DropTable
DROP TABLE `EvaluationStatus`;
