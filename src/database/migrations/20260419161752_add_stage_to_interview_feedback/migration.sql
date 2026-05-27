/*
  Warnings:

  - A unique constraint covering the columns `[applicationId,interviewerId,stageId]` on the table `InterviewFeedback` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `stageId` to the `InterviewFeedback` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey (must drop before altering the unique index in MySQL)
ALTER TABLE `InterviewFeedback` DROP FOREIGN KEY `InterviewFeedback_applicationId_fkey`;

-- DropIndex
DROP INDEX `InterviewFeedback_applicationId_interviewerId_key` ON `InterviewFeedback`;

-- AlterTable
ALTER TABLE `InterviewFeedback` ADD COLUMN `stageId` INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `InterviewFeedback_applicationId_interviewerId_stageId_key` ON `InterviewFeedback`(`applicationId`, `interviewerId`, `stageId`);

-- AddForeignKey (re-add the applicationId FK that was dropped above)
ALTER TABLE `InterviewFeedback` ADD CONSTRAINT `InterviewFeedback_applicationId_fkey` FOREIGN KEY (`applicationId`) REFERENCES `Application`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `InterviewFeedback` ADD CONSTRAINT `InterviewFeedback_stageId_fkey` FOREIGN KEY (`stageId`) REFERENCES `HiringStage`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
