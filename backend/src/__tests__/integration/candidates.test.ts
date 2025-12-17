import request from 'supertest';
import { app } from '../../index';
import { cleanDatabase, disconnectDatabase } from '../helpers/testDatabase';
import { getPrismaClient } from '../helpers/testDatabase';

describe('POST /candidates - Integration Tests', () => {
  beforeAll(async () => {
    await cleanDatabase();
  });

  afterAll(async () => {
    await cleanDatabase();
    await disconnectDatabase();
  });

  beforeEach(async () => {
    await cleanDatabase();
  });

  it('should create candidate successfully with all fields', async () => {
    const candidateData = {
      firstName: 'Albert',
      lastName: 'Saelices',
      email: `albert.saelices.${Date.now()}@gmail.com`,
      phone: '656874937',
      address: 'Calle Sant Dalmir 2, 5ºB. Barcelona',
      educations: [
        {
          institution: 'UC3M',
          title: 'Computer Science',
          startDate: '2006-12-31',
          endDate: '2010-12-26',
        },
      ],
      workExperiences: [
        {
          company: 'Coca Cola',
          position: 'SWE',
          description: '',
          startDate: '2011-01-13',
          endDate: '2013-01-17',
        },
      ],
      cv: {
        filePath: 'uploads/1715760936750-cv.pdf',
        fileType: 'application/pdf',
      },
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.firstName).toBe(candidateData.firstName);
    expect(response.body.lastName).toBe(candidateData.lastName);
    expect(response.body.email).toBe(candidateData.email);

    // Verify in database
    const prisma = getPrismaClient();
    const candidate = await prisma.candidate.findUnique({
      where: { id: response.body.id },
      include: {
        educations: true,
        workExperiences: true,
        resumes: true,
      },
    });

    expect(candidate).not.toBeNull();
    expect(candidate?.educations).toHaveLength(1);
    expect(candidate?.workExperiences).toHaveLength(1);
    expect(candidate?.resumes).toHaveLength(1);
  });

  it('should create candidate with only required fields', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: `john.doe.${Date.now()}@example.com`,
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.firstName).toBe(candidateData.firstName);
    expect(response.body.lastName).toBe(candidateData.lastName);
    expect(response.body.email).toBe(candidateData.email);
  });

  it('should return 400 when firstName is invalid', async () => {
    const candidateData = {
      firstName: 'J', // Too short
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(400);

    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toContain('error');
  });

  it('should return 400 when lastName is invalid', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'D', // Too short
      email: 'john.doe@example.com',
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(400);

    expect(response.body).toHaveProperty('message');
  });

  it('should return 400 when email is invalid', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'invalid-email', // Invalid format
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(400);

    expect(response.body).toHaveProperty('message');
  });

  it('should return 400 when email already exists', async () => {
    const email = `duplicate.${Date.now()}@example.com`;
    
    // Create first candidate
    const candidateData1 = {
      firstName: 'John',
      lastName: 'Doe',
      email: email,
    };

    await request(app)
      .post('/candidates')
      .send(candidateData1)
      .expect(201);

    // Try to create second candidate with same email
    const candidateData2 = {
      firstName: 'Jane',
      lastName: 'Doe',
      email: email,
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData2)
      .expect(400);

    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toContain('email');
  });

  it('should create candidate with educations', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: `john.doe.${Date.now()}@example.com`,
      educations: [
        {
          institution: 'UC3M',
          title: 'Computer Science',
          startDate: '2006-12-31',
          endDate: '2010-12-26',
        },
        {
          institution: 'MIT',
          title: 'Master in AI',
          startDate: '2010-09-01',
          endDate: '2012-06-30',
        },
      ],
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(201);

    // Verify educations in database
    const prisma = getPrismaClient();
    const candidate = await prisma.candidate.findUnique({
      where: { id: response.body.id },
      include: { educations: true },
    });

    expect(candidate?.educations).toHaveLength(2);
  });

  it('should create candidate with workExperiences', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: `john.doe.${Date.now()}@example.com`,
      workExperiences: [
        {
          company: 'Coca Cola',
          position: 'SWE',
          description: 'Software Engineer',
          startDate: '2011-01-13',
          endDate: '2013-01-17',
        },
        {
          company: 'Google',
          position: 'Senior SWE',
          startDate: '2013-02-01',
          endDate: '2015-12-31',
        },
      ],
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(201);

    // Verify workExperiences in database
    const prisma = getPrismaClient();
    const candidate = await prisma.candidate.findUnique({
      where: { id: response.body.id },
      include: { workExperiences: true },
    });

    expect(candidate?.workExperiences).toHaveLength(2);
  });

  it('should create candidate with cv', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: `john.doe.${Date.now()}@example.com`,
      cv: {
        filePath: 'uploads/test-cv.pdf',
        fileType: 'application/pdf',
      },
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(201);

    // Verify resume in database
    const prisma = getPrismaClient();
    const candidate = await prisma.candidate.findUnique({
      where: { id: response.body.id },
      include: { resumes: true },
    });

    expect(candidate?.resumes).toHaveLength(1);
    expect(candidate?.resumes[0].filePath).toBe(candidateData.cv.filePath);
    expect(candidate?.resumes[0].fileType).toBe(candidateData.cv.fileType);
  });

  it('should return 400 when education data is invalid', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: `john.doe.${Date.now()}@example.com`,
      educations: [
        {
          institution: 'UC3M',
          title: 'Computer Science',
          startDate: '31-12-2006', // Invalid format
          endDate: '2010-12-26',
        },
      ],
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(400);

    expect(response.body).toHaveProperty('message');
  });

  it('should return 400 when workExperience data is invalid', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: `john.doe.${Date.now()}@example.com`,
      workExperiences: [
        {
          company: 'Coca Cola',
          position: 'SWE',
          startDate: '13-01-2011', // Invalid format
          endDate: '2013-01-17',
        },
      ],
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(400);

    expect(response.body).toHaveProperty('message');
  });

  it('should return 400 when phone format is invalid', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: `john.doe.${Date.now()}@example.com`,
      phone: '123456789', // Invalid format (should start with 6, 7, or 9)
    };

    const response = await request(app)
      .post('/candidates')
      .send(candidateData)
      .expect(400);

    expect(response.body).toHaveProperty('message');
  });
});
