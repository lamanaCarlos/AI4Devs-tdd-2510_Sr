import { validateCandidateData } from '../validator';

describe('Validator - Candidate Data Validation', () => {
  describe('firstName validation', () => {
    it('should throw error when firstName is missing', () => {
      const candidateData = {
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid name');
    });

    it('should throw error when firstName is less than 2 characters', () => {
      const candidateData = {
        firstName: 'J',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid name');
    });

    it('should throw error when firstName is more than 100 characters', () => {
      const candidateData = {
        firstName: 'A'.repeat(101),
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid name');
    });

    it('should throw error when firstName contains invalid characters', () => {
      const candidateData = {
        firstName: 'John123',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid name');
    });

    it('should not throw error when firstName is valid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should accept firstName with Spanish characters', () => {
      const candidateData = {
        firstName: 'José',
        lastName: 'García',
        email: 'jose.garcia@example.com',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });
  });

  describe('lastName validation', () => {
    it('should throw error when lastName is missing', () => {
      const candidateData = {
        firstName: 'John',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid name');
    });

    it('should throw error when lastName is less than 2 characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'D',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid name');
    });

    it('should throw error when lastName is more than 100 characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'D'.repeat(101),
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid name');
    });

    it('should throw error when lastName contains invalid characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe123',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid name');
    });

    it('should not throw error when lastName is valid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });
  });

  describe('email validation', () => {
    it('should throw error when email is missing', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid email');
    });

    it('should throw error when email format is invalid - missing @', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'johndoeexample.com',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid email');
    });

    it('should throw error when email format is invalid - missing domain', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid email');
    });

    it('should throw error when email format is invalid - missing TLD', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid email');
    });

    it('should not throw error when email is valid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should accept email with special characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe+test@example.co.uk',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });
  });

  describe('phone validation', () => {
    it('should not throw error when phone is missing (optional)', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should throw error when phone format is invalid - wrong length', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '12345678',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid phone');
    });

    it('should throw error when phone format is invalid - wrong starting digit', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '123456789',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid phone');
    });

    it('should not throw error when phone is valid - starts with 6', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '612345678',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should not throw error when phone is valid - starts with 7', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '712345678',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should not throw error when phone is valid - starts with 9', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '912345678',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });
  });

  describe('address validation', () => {
    it('should not throw error when address is missing (optional)', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should throw error when address is more than 100 characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        address: 'A'.repeat(101),
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid address');
    });

    it('should not throw error when address is valid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        address: 'Calle Sant Dalmir 2, 5ºB. Barcelona',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should accept address with exactly 100 characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        address: 'A'.repeat(100),
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });
  });

  describe('educations validation', () => {
    it('should not throw error when educations is missing (optional)', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should throw error when institution is missing', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        educations: [
          {
            title: 'Computer Science',
            startDate: '2006-12-31',
            endDate: '2010-12-26',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid institution');
    });

    it('should throw error when institution is more than 100 characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        educations: [
          {
            institution: 'A'.repeat(101),
            title: 'Computer Science',
            startDate: '2006-12-31',
            endDate: '2010-12-26',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid institution');
    });

    it('should throw error when title is missing', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        educations: [
          {
            institution: 'UC3M',
            startDate: '2006-12-31',
            endDate: '2010-12-26',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid title');
    });

    it('should throw error when title is more than 100 characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        educations: [
          {
            institution: 'UC3M',
            title: 'A'.repeat(101),
            startDate: '2006-12-31',
            endDate: '2010-12-26',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid title');
    });

    it('should throw error when startDate format is invalid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        educations: [
          {
            institution: 'UC3M',
            title: 'Computer Science',
            startDate: '31-12-2006',
            endDate: '2010-12-26',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid date');
    });

    it('should throw error when endDate format is invalid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        educations: [
          {
            institution: 'UC3M',
            title: 'Computer Science',
            startDate: '2006-12-31',
            endDate: '26-12-2010',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid end date');
    });

    it('should not throw error when education is valid', () => {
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

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should not throw error when endDate is missing (optional)', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        educations: [
          {
            institution: 'UC3M',
            title: 'Computer Science',
            startDate: '2006-12-31',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should validate multiple educations', () => {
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
          {
            institution: 'MIT',
            title: 'Master in AI',
            startDate: '2010-09-01',
            endDate: '2012-06-30',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });
  });

  describe('workExperiences validation', () => {
    it('should not throw error when workExperiences is missing (optional)', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should throw error when company is missing', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            position: 'SWE',
            startDate: '2011-01-13',
            endDate: '2013-01-17',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid company');
    });

    it('should throw error when company is more than 100 characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            company: 'A'.repeat(101),
            position: 'SWE',
            startDate: '2011-01-13',
            endDate: '2013-01-17',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid company');
    });

    it('should throw error when position is missing', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            company: 'Coca Cola',
            startDate: '2011-01-13',
            endDate: '2013-01-17',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid position');
    });

    it('should throw error when position is more than 100 characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            company: 'Coca Cola',
            position: 'A'.repeat(101),
            startDate: '2011-01-13',
            endDate: '2013-01-17',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid position');
    });

    it('should throw error when description is more than 200 characters', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            company: 'Coca Cola',
            position: 'SWE',
            description: 'A'.repeat(201),
            startDate: '2011-01-13',
            endDate: '2013-01-17',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid description');
    });

    it('should throw error when startDate format is invalid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            company: 'Coca Cola',
            position: 'SWE',
            startDate: '13-01-2011',
            endDate: '2013-01-17',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid date');
    });

    it('should throw error when endDate format is invalid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            company: 'Coca Cola',
            position: 'SWE',
            startDate: '2011-01-13',
            endDate: '17-01-2013',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid end date');
    });

    it('should not throw error when workExperience is valid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            company: 'Coca Cola',
            position: 'SWE',
            description: 'Software Engineer',
            startDate: '2011-01-13',
            endDate: '2013-01-17',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should not throw error when description is missing (optional)', () => {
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

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should not throw error when endDate is missing (optional)', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        workExperiences: [
          {
            company: 'Coca Cola',
            position: 'SWE',
            startDate: '2011-01-13',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should validate multiple workExperiences', () => {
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
          {
            company: 'Google',
            position: 'Senior SWE',
            startDate: '2013-02-01',
            endDate: '2015-12-31',
          },
        ],
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });
  });

  describe('cv validation', () => {
    it('should not throw error when cv is missing (optional)', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should not throw error when cv is empty object', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        cv: {},
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });

    it('should throw error when cv is not an object', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        cv: 'invalid',
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid CV data');
    });

    it('should throw error when filePath is missing', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        cv: {
          fileType: 'application/pdf',
        },
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid CV data');
    });

    it('should throw error when fileType is missing', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        cv: {
          filePath: 'uploads/cv.pdf',
        },
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid CV data');
    });

    it('should throw error when filePath is not a string', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        cv: {
          filePath: 123,
          fileType: 'application/pdf',
        },
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid CV data');
    });

    it('should throw error when fileType is not a string', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        cv: {
          filePath: 'uploads/cv.pdf',
          fileType: 123,
        },
      };

      expect(() => validateCandidateData(candidateData)).toThrow('Invalid CV data');
    });

    it('should not throw error when cv is valid', () => {
      const candidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        cv: {
          filePath: 'uploads/1715760936750-cv.pdf',
          fileType: 'application/pdf',
        },
      };

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });
  });

  describe('complete candidate validation', () => {
    it('should validate a complete candidate with all fields', () => {
      const candidateData = {
        firstName: 'Albert',
        lastName: 'Saelices',
        email: 'albert.saelices@gmail.com',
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

      expect(() => validateCandidateData(candidateData)).not.toThrow();
    });
  });
});
