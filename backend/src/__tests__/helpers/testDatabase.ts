import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Clean all tables in the database
 * This should be called before each test suite to ensure a clean state
 */
export async function cleanDatabase() {
  // Delete in order to respect foreign key constraints
  await prisma.resume.deleteMany();
  await prisma.workExperience.deleteMany();
  await prisma.education.deleteMany();
  await prisma.candidate.deleteMany();
}

/**
 * Disconnect from the database
 * This should be called after all tests are done
 */
export async function disconnectDatabase() {
  await prisma.$disconnect();
}

/**
 * Get Prisma client instance for tests
 */
export function getPrismaClient(): PrismaClient {
  return prisma;
}
