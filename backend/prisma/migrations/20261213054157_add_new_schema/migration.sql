-- AlterTable
ALTER TABLE "Booking" ADD COLUMN     "cancellationReason" TEXT;

-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "deletionReason" TEXT,
ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX "Event_isDeleted_dateTime_idx" ON "Event"("isDeleted", "dateTime");
