-- CreateTable
CREATE TABLE "Testimonial" (
    "id" SERIAL NOT NULL,
    "authorName" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "photoUrl" TEXT,
    "date" DATE NOT NULL,

    CONSTRAINT "Testimonial_pkey" PRIMARY KEY ("id")
);
