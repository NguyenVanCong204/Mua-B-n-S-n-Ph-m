/*
  Warnings:

  - Added the required column `qualty` to the `History` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `history` ADD COLUMN `qualty` INTEGER NOT NULL;
