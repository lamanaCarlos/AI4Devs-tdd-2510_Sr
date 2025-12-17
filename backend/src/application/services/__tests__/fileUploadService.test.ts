import { Request, Response } from 'express';

// Mock multer before importing the service
const mockUploader = jest.fn();

jest.doMock('multer', () => {
  const MulterError = class MulterError extends Error {
    code: string;
    field: string;
    constructor(code: string, field: string) {
      super();
      this.code = code;
      this.field = field;
      this.name = 'MulterError';
    }
  };

  const mockMulterFn = jest.fn(() => ({
    single: jest.fn(() => mockUploader),
  }));

  (mockMulterFn as any).diskStorage = jest.fn(() => ({}));

  return {
    __esModule: true,
    default: mockMulterFn,
    MulterError,
  };
});

// Import after mocking
const { uploadFile } = require('../fileUploadService');

describe('FileUploadService - uploadFile', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockFile: Express.Multer.File;

  beforeEach(() => {
    jest.clearAllMocks();

    mockFile = {
      fieldname: 'file',
      originalname: 'test.pdf',
      encoding: '7bit',
      mimetype: 'application/pdf',
      size: 1024,
      destination: 'uploads/',
      filename: '1234567890-test.pdf',
      path: 'uploads/1234567890-test.pdf',
      buffer: Buffer.from('test'),
    } as Express.Multer.File;

    mockRequest = {
      file: mockFile,
    };

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    // Setup default mock behavior
    mockUploader.mockImplementation((req: Request, res: Response, callback: (err: any) => void) => {
      callback(null);
    });
  });

  it('should upload file successfully when file is PDF', () => {
    uploadFile(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(200);
    expect(mockResponse.json).toHaveBeenCalledWith({
      filePath: mockFile.path,
      fileType: mockFile.mimetype,
    });
  });

  it('should upload file successfully when file is DOCX', () => {
    const docxFile = {
      ...mockFile,
      mimetype: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      originalname: 'test.docx',
      filename: '1234567890-test.docx',
      path: 'uploads/1234567890-test.docx',
    };

    mockRequest.file = docxFile;

    uploadFile(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(200);
    expect(mockResponse.json).toHaveBeenCalledWith({
      filePath: docxFile.path,
      fileType: docxFile.mimetype,
    });
  });

  it('should return error when file type is invalid', () => {
    mockRequest.file = undefined;

    uploadFile(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      error: 'Invalid file type, only PDF and DOCX are allowed!',
    });
  });

  it('should return error when no file is provided', () => {
    mockRequest.file = undefined;

    uploadFile(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(400);
    expect(mockResponse.json).toHaveBeenCalledWith({
      error: 'Invalid file type, only PDF and DOCX are allowed!',
    });
  });

  it('should return error when MulterError occurs', () => {
    const MulterError = require('multer').MulterError;
    const multerError = new MulterError('LIMIT_FILE_SIZE', 'file');
    multerError.message = 'File too large';

    mockUploader.mockImplementationOnce((req: Request, res: Response, callback: (err: any) => void) => {
      callback(multerError);
    });

    uploadFile(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      error: 'File too large',
    });
  });

  it('should return error when other error occurs', () => {
    const error = new Error('Unexpected error');

    mockUploader.mockImplementationOnce((req: Request, res: Response, callback: (err: any) => void) => {
      callback(error);
    });

    uploadFile(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(500);
    expect(mockResponse.json).toHaveBeenCalledWith({
      error: 'Unexpected error',
    });
  });
});
