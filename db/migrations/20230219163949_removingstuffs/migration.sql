/*
  Warnings:

  - You are about to drop the `Course` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Lesson` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `LessonAttendance` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `LessonDates` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `LessonTeacher` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `Course` DROP FOREIGN KEY `Course_organizationId_fkey`;

-- DropForeignKey
ALTER TABLE `Lesson` DROP FOREIGN KEY `Lesson_courseId_fkey`;

-- DropForeignKey
ALTER TABLE `LessonAttendance` DROP FOREIGN KEY `LessonAttendance_lessonDateId_fkey`;

-- DropForeignKey
ALTER TABLE `LessonAttendance` DROP FOREIGN KEY `LessonAttendance_userId_fkey`;

-- DropForeignKey
ALTER TABLE `LessonDates` DROP FOREIGN KEY `LessonDates_lessonId_fkey`;

-- DropForeignKey
ALTER TABLE `LessonTeacher` DROP FOREIGN KEY `LessonTeacher_lessonId_fkey`;

-- DropForeignKey
ALTER TABLE `LessonTeacher` DROP FOREIGN KEY `LessonTeacher_userId_fkey`;

-- DropTable
DROP TABLE `Course`;

-- DropTable
DROP TABLE `Lesson`;

-- DropTable
DROP TABLE `LessonAttendance`;

-- DropTable
DROP TABLE `LessonDates`;

-- DropTable
DROP TABLE `LessonTeacher`;
