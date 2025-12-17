import { addCandidate } from '../candidateService';
import { validateCandidateData } from '../../validator';
import { Candidate } from '../../../domain/models/Candidate';
import { Education } from '../../../domain/models/Education';
import { WorkExperience } from '../../../domain/models/WorkExperience';
import { Resume } from '../../../domain/models/Resume';

// Mock the validator
jest.mock('../../validator', () => ({
  validateCandidateData: jest.fn(),
}));

// Mock the domain models
jest.mock('../../../domain/models/Candidate');
jest.mock('../../../domain/models/Education');
jest.mock('../../../domain/models/WorkExperience');
jest.mock('../../../domain/models/Resume');

describe('CandidateService - addCandidate', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call validateCandidateData with candidateData', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const mockSavedCandidate = { id: 1, ...candidateData };
    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);

    await addCandidate(candidateData);

    expect(validateCandidateData).toHaveBeenCalledWith(candidateData);
  });

  it('should create candidate in database', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const mockSavedCandidate = { id: 1, ...candidateData };
    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);

    const result = await addCandidate(candidateData);

    expect(Candidate).toHaveBeenCalledWith(candidateData);
    expect(mockCandidateInstance.save).toHaveBeenCalled();
    expect(result).toEqual(mockSavedCandidate);
  });

  it('should create educations when provided', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      educations: [
        {
          institution: 'UC3M',
          title: 'Computer Science',
          startDate: '2006-12-31',
          endDate: '2010-12-26',
        },
      ],
    };

    const mockSavedCandidate = { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com' };
    const mockEducationInstance = {
      candidateId: undefined,
      save: jest.fn().mockResolvedValue({ id: 1 }),
    };

    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);
    (Education as jest.MockedClass<typeof Education>).mockImplementation(() => mockEducationInstance as any);

    await addCandidate(candidateData);

    expect(Education).toHaveBeenCalledWith(candidateData.educations[0]);
    expect(mockEducationInstance.candidateId).toBe(1);
    expect(mockEducationInstance.save).toHaveBeenCalled();
  });

  it('should create workExperiences when provided', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      workExperiences: [
        {
          company: 'Coca Cola',
          position: 'SWE',
          startDate: '2011-01-13',
          endDate: '2013-01-17',
        },
      ],
    };

    const mockSavedCandidate = { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com' };
    const mockWorkExperienceInstance = {
      candidateId: undefined,
      save: jest.fn().mockResolvedValue({ id: 1 }),
    };

    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);
    (WorkExperience as jest.MockedClass<typeof WorkExperience>).mockImplementation(() => mockWorkExperienceInstance as any);

    await addCandidate(candidateData);

    expect(WorkExperience).toHaveBeenCalledWith(candidateData.workExperiences[0]);
    expect(mockWorkExperienceInstance.candidateId).toBe(1);
    expect(mockWorkExperienceInstance.save).toHaveBeenCalled();
  });

  it('should create resume when cv is provided', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      cv: {
        filePath: 'uploads/cv.pdf',
        fileType: 'application/pdf',
      },
    };

    const mockSavedCandidate = { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com' };
    const mockResumeInstance = {
      candidateId: undefined,
      save: jest.fn().mockResolvedValue({ id: 1 }),
    };

    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);
    (Resume as jest.MockedClass<typeof Resume>).mockImplementation(() => mockResumeInstance as any);

    await addCandidate(candidateData);

    expect(Resume).toHaveBeenCalledWith(candidateData.cv);
    expect(mockResumeInstance.candidateId).toBe(1);
    expect(mockResumeInstance.save).toHaveBeenCalled();
  });

  it('should throw error when email already exists (P2002)', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const mockCandidateInstance = {
      save: jest.fn().mockRejectedValue({ code: 'P2002' }),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);

    await expect(addCandidate(candidateData)).rejects.toThrow('The email already exists in the database');
  });

  it('should throw error when validation fails', async () => {
    const candidateData = {
      firstName: 'J',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const validationError = new Error('Invalid name');
    (validateCandidateData as jest.Mock).mockImplementation(() => {
      throw validationError;
    });

    await expect(addCandidate(candidateData)).rejects.toThrow('Invalid name');
    expect(Candidate).not.toHaveBeenCalled();
  });

  it('should handle candidate with all fields', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '612345678',
      address: '123 Main St',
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
          startDate: '2011-01-13',
          endDate: '2013-01-17',
        },
      ],
      cv: {
        filePath: 'uploads/cv.pdf',
        fileType: 'application/pdf',
      },
    };

    const mockSavedCandidate = { id: 1, ...candidateData };
    const mockEducationInstance = {
      candidateId: undefined,
      save: jest.fn().mockResolvedValue({ id: 1 }),
    };
    const mockWorkExperienceInstance = {
      candidateId: undefined,
      save: jest.fn().mockResolvedValue({ id: 1 }),
    };
    const mockResumeInstance = {
      candidateId: undefined,
      save: jest.fn().mockResolvedValue({ id: 1 }),
    };

    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);
    (Education as jest.MockedClass<typeof Education>).mockImplementation(() => mockEducationInstance as any);
    (WorkExperience as jest.MockedClass<typeof WorkExperience>).mockImplementation(() => mockWorkExperienceInstance as any);
    (Resume as jest.MockedClass<typeof Resume>).mockImplementation(() => mockResumeInstance as any);

    const result = await addCandidate(candidateData);

    expect(result).toEqual(mockSavedCandidate);
    expect(mockEducationInstance.save).toHaveBeenCalled();
    expect(mockWorkExperienceInstance.save).toHaveBeenCalled();
    expect(mockResumeInstance.save).toHaveBeenCalled();
  });

  it('should not create educations when not provided', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const mockSavedCandidate = { id: 1, ...candidateData };
    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);

    await addCandidate(candidateData);

    expect(Education).not.toHaveBeenCalled();
  });

  it('should not create workExperiences when not provided', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const mockSavedCandidate = { id: 1, ...candidateData };
    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);

    await addCandidate(candidateData);

    expect(WorkExperience).not.toHaveBeenCalled();
  });

  it('should not create resume when cv is not provided', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const mockSavedCandidate = { id: 1, ...candidateData };
    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);

    await addCandidate(candidateData);

    expect(Resume).not.toHaveBeenCalled();
  });

  it('should not create resume when cv is empty object', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      cv: {},
    };

    const mockSavedCandidate = { id: 1, ...candidateData };
    const mockCandidateInstance = {
      save: jest.fn().mockResolvedValue(mockSavedCandidate),
      education: [],
      workExperience: [],
      resumes: [],
    };

    (validateCandidateData as jest.Mock).mockImplementation(() => {});
    (Candidate as jest.MockedClass<typeof Candidate>).mockImplementation(() => mockCandidateInstance as any);

    await addCandidate(candidateData);

    expect(Resume).not.toHaveBeenCalled();
  });
});
