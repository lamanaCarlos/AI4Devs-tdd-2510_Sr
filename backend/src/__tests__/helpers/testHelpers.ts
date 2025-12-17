import { PrismaClient } from '@prisma/client';
import { getPrismaClient } from './testDatabase';

/**
 * Create a test candidate with minimal required fields
 */
export async function createTestCandidate(data?: {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
}) {
  const prisma = getPrismaClient();
  
  return await prisma.candidate.create({
    data: {
      firstName: data?.firstName || 'John',
      lastName: data?.lastName || 'Doe',
      email: data?.email || `john.doe.${Date.now()}@example.com`,
      phone: data?.phone,
      address: data?.address,
    },
  });
}

/**
 * Create a test candidate with education
 */
export async function createTestCandidateWithEducation(educationData?: {
  institution?: string;
  title?: string;
  startDate?: string;
  endDate?: string;
}) {
  const candidate = await createTestCandidate();
  const prisma = getPrismaClient();

  const education = await prisma.education.create({
    data: {
      candidateId: candidate.id,
      institution: educationData?.institution || 'UC3M',
      title: educationData?.title || 'Computer Science',
      startDate: new Date(educationData?.startDate || '2006-12-31'),
      endDate: educationData?.endDate ? new Date(educationData.endDate) : null,
    },
  });

  return { candidate, education };
}

/**
 * Create a test candidate with work experience
 */
export async function createTestCandidateWithWorkExperience(workExperienceData?: {
  company?: string;
  position?: string;
  description?: string;
  startDate?: string;
  endDate?: string;
}) {
  const candidate = await createTestCandidate();
  const prisma = getPrismaClient();

  const workExperience = await prisma.workExperience.create({
    data: {
      candidateId: candidate.id,
      company: workExperienceData?.company || 'Coca Cola',
      position: workExperienceData?.position || 'SWE',
      description: workExperienceData?.description,
      startDate: new Date(workExperienceData?.startDate || '2011-01-13'),
      endDate: workExperienceData?.endDate ? new Date(workExperienceData.endDate) : null,
    },
  });

  return { candidate, workExperience };
}

/**
 * Create a test candidate with resume
 */
export async function createTestCandidateWithResume(resumeData?: {
  filePath?: string;
  fileType?: string;
}) {
  const candidate = await createTestCandidate();
  const prisma = getPrismaClient();

  const resume = await prisma.resume.create({
    data: {
      candidateId: candidate.id,
      filePath: resumeData?.filePath || 'uploads/test-cv.pdf',
      fileType: resumeData?.fileType || 'application/pdf',
      uploadDate: new Date(),
    },
  });

  return { candidate, resume };
}

/**
 * Create a complete test candidate with all fields
 */
export async function createCompleteTestCandidate() {
  const candidate = await createTestCandidate({
    firstName: 'Albert',
    lastName: 'Saelices',
    email: `albert.saelices.${Date.now()}@gmail.com`,
    phone: '656874937',
    address: 'Calle Sant Dalmir 2, 5ºB. Barcelona',
  });

  const prisma = getPrismaClient();

  const education = await prisma.education.create({
    data: {
      candidateId: candidate.id,
      institution: 'UC3M',
      title: 'Computer Science',
      startDate: new Date('2006-12-31'),
      endDate: new Date('2010-12-26'),
    },
  });

  const workExperience = await prisma.workExperience.create({
    data: {
      candidateId: candidate.id,
      company: 'Coca Cola',
      position: 'SWE',
      description: '',
      startDate: new Date('2011-01-13'),
      endDate: new Date('2013-01-17'),
    },
  });

  const resume = await prisma.resume.create({
    data: {
      candidateId: candidate.id,
      filePath: 'uploads/1715760936750-cv.pdf',
      fileType: 'application/pdf',
      uploadDate: new Date(),
    },
  });

  return { candidate, education, workExperience, resume };
}
