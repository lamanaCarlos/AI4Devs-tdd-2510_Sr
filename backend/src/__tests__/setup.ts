// Setup file for Jest tests
// This file runs before all tests

import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from backend directory
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// Set default DATABASE_URL for tests if not provided
// Using the same database as development (as per user requirements)
// Default credentials from README: postgres:password@localhost:5432/mydatabase
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'postgresql://postgres:password@localhost:5432/mydatabase';
}

