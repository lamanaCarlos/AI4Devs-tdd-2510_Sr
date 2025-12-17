import { Request, Response } from 'express';
import { addCandidateController } from '../candidateController';
import { addCandidate } from '../../../application/services/candidateService';

// Mock the service
jest.mock('../../../application/services/candidateService', () => ({
  addCandidate: jest.fn(),
}));

describe('CandidateController - addCandidateController', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    jest.clearAllMocks();

    mockRequest = {
      body: {},
    };

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
  });

  it('should return 201 and candidate data when candidate is created successfully', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const savedCandidate = {
      id: 1,
      ...candidateData,
    };

    mockRequest.body = candidateData;
    (addCandidate as jest.Mock).mockResolvedValue(savedCandidate);

    await addCandidateController(mockRequest as Request, mockResponse as Response);

    expect(addCandidate).toHaveBeenCalledWith(candidateData);
    expect(mockResponse.status).toHaveBeenCalledWith(201);
    expect(mockResponse.json).toHaveBeenCalledWith({
      message: 'Candidate added successfully',
      data: savedCandidate,
    });
  });

  it('should return 400 and error message when service throws error', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const error = new Error('The email already exists in the database');
    mockRequest.body = candidateData;
    (addCandidate as jest.Mock).mockRejectedValue(error);

    await addCandidateController(mockRequest as Request, mockResponse as Response);

    expect(addCandidate).toHaveBeenCalledWith(candidateData);
    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      message: 'Error adding candidate',
      error: 'The email already exists in the database',
    });
  });

  it('should handle unknown errors', async () => {
    const candidateData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const error = 'Unknown error type';
    mockRequest.body = candidateData;
    (addCandidate as jest.Mock).mockRejectedValue(error);

    await addCandidateController(mockRequest as Request, mockResponse as Response);

    expect(addCandidate).toHaveBeenCalledWith(candidateData);
    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      message: 'Error adding candidate',
      error: 'Unknown error',
    });
  });

  it('should handle validation errors', async () => {
    const candidateData = {
      firstName: 'J',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const error = new Error('Invalid name');
    mockRequest.body = candidateData;
    (addCandidate as jest.Mock).mockRejectedValue(error);

    await addCandidateController(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      message: 'Error adding candidate',
      error: 'Invalid name',
    });
  });
});
