/*
  Warnings:

  - A unique constraint covering the columns `[id]` on the table `Poll` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `PollOption` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Vote` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Poll_id_key" ON "public"."Poll"("id");

-- CreateIndex
CREATE UNIQUE INDEX "PollOption_id_key" ON "public"."PollOption"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Vote_id_key" ON "public"."Vote"("id");
