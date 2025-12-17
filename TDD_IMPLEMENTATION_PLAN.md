# Plan de Implementación TDD - LTI Talent Tracking System

## Resumen del Proyecto

Sistema de seguimiento de talento (LTI) con:
- **Backend**: Express + TypeScript + Prisma + PostgreSQL
- **Frontend**: React + TypeScript
- **Testing**: Jest (unitarios e integración)
- **Comando de test**: `npm run test` (tanto frontend como backend)

## Requerimientos Identificados

Basado en el análisis del README y `api-spec.yaml`:

1. **POST /candidates** - Crear un nuevo candidato
   - Validaciones de campos (firstName, lastName, email, phone, address)
   - Validaciones de educations (array)
   - Validaciones de workExperiences (array)
   - Validaciones de cv (objeto con filePath y fileType)
   - Manejo de errores (email duplicado, validaciones fallidas)

2. **POST /upload** - Subir archivo CV
   - Validación de tipo de archivo (solo PDF y DOCX)
   - Validación de tamaño (máximo 10MB)
   - Retornar filePath y fileType

## Configuración Inicial

### Paso 1: Configurar Jest para Backend

**Objetivo**: Configurar Jest con TypeScript y Prisma para el backend

**Tareas**:
1. Crear `backend/jest.config.js` con configuración para TypeScript
2. Instalar dependencias necesarias (si faltan):
   - `@types/jest`
   - `ts-jest`
   - `jest`
   - `@prisma/client` (ya existe)
3. Configurar setupFiles para Prisma
4. Configurar coverage de Jest
5. Verificar que `npm run test` funcione

**Archivos a crear/modificar**:
- `backend/jest.config.js`
- `backend/package.json` (verificar scripts)

### Paso 2: Configurar Jest para Frontend

**Objetivo**: Configurar Jest para React con TypeScript

**Tareas**:
1. Verificar que existe `frontend/jest.config.js` (según package.json)
2. Si no existe, crearlo con configuración para React + TypeScript
3. Configurar setupFilesAfterEnv para @testing-library/jest-dom
4. Verificar que `npm run test` funcione

**Archivos a crear/modificar**:
- `frontend/jest.config.js` (si no existe)

## Implementación TDD - Backend

### Fase 1: Tests de Validación (Unit Tests)

#### Paso 3: Tests para Validator - firstName

**Objetivo**: Validar que el validator valida correctamente el campo firstName

**TDD Cycle**:
1. **RED**: Crear `backend/src/application/__tests__/validator.test.ts`
   - Test: `should throw error when firstName is missing`
   - Test: `should throw error when firstName is less than 2 characters`
   - Test: `should throw error when firstName is more than 100 characters`
   - Test: `should throw error when firstName contains invalid characters`
   - Test: `should not throw error when firstName is valid`
2. **GREEN**: Implementar/ajustar validación en `validator.ts`
3. **REFACTOR**: Mejorar código si es necesario

**Archivos**:
- `backend/src/application/__tests__/validator.test.ts`

#### Paso 4: Tests para Validator - lastName

**Objetivo**: Validar que el validator valida correctamente el campo lastName

**TDD Cycle**:
1. **RED**: Agregar tests en `validator.test.ts`
   - Test: `should throw error when lastName is missing`
   - Test: `should throw error when lastName is less than 2 characters`
   - Test: `should throw error when lastName is more than 100 characters`
   - Test: `should throw error when lastName contains invalid characters`
   - Test: `should not throw error when lastName is valid`
2. **GREEN**: Verificar que la implementación actual funciona
3. **REFACTOR**: Si es necesario

#### Paso 5: Tests para Validator - email

**Objetivo**: Validar que el validator valida correctamente el campo email

**TDD Cycle**:
1. **RED**: Agregar tests en `validator.test.ts`
   - Test: `should throw error when email is missing`
   - Test: `should throw error when email format is invalid`
   - Test: `should not throw error when email is valid`
2. **GREEN**: Verificar que la implementación actual funciona
3. **REFACTOR**: Si es necesario

#### Paso 6: Tests para Validator - phone

**Objetivo**: Validar que el validator valida correctamente el campo phone

**TDD Cycle**:
1. **RED**: Agregar tests en `validator.test.ts`
   - Test: `should not throw error when phone is missing (optional)`
   - Test: `should throw error when phone format is invalid`
   - Test: `should not throw error when phone is valid (Spanish format)`
2. **GREEN**: Verificar que la implementación actual funciona
3. **REFACTOR**: Si es necesario

#### Paso 7: Tests para Validator - address

**Objetivo**: Validar que el validator valida correctamente el campo address

**TDD Cycle**:
1. **RED**: Agregar tests en `validator.test.ts`
   - Test: `should not throw error when address is missing (optional)`
   - Test: `should throw error when address is more than 100 characters`
   - Test: `should not throw error when address is valid`
2. **GREEN**: Verificar que la implementación actual funciona
3. **REFACTOR**: Si es necesario

#### Paso 8: Tests para Validator - educations

**Objetivo**: Validar que el validator valida correctamente el array de educations

**TDD Cycle**:
1. **RED**: Agregar tests en `validator.test.ts`
   - Test: `should not throw error when educations is missing (optional)`
   - Test: `should throw error when institution is missing`
   - Test: `should throw error when institution is more than 100 characters`
   - Test: `should throw error when title is missing`
   - Test: `should throw error when title is more than 100 characters`
   - Test: `should throw error when startDate format is invalid`
   - Test: `should throw error when endDate format is invalid`
   - Test: `should not throw error when education is valid`
2. **GREEN**: Verificar que la implementación actual funciona
3. **REFACTOR**: Si es necesario

#### Paso 9: Tests para Validator - workExperiences

**Objetivo**: Validar que el validator valida correctamente el array de workExperiences

**TDD Cycle**:
1. **RED**: Agregar tests en `validator.test.ts`
   - Test: `should not throw error when workExperiences is missing (optional)`
   - Test: `should throw error when company is missing`
   - Test: `should throw error when company is more than 100 characters`
   - Test: `should throw error when position is missing`
   - Test: `should throw error when position is more than 100 characters`
   - Test: `should throw error when description is more than 200 characters`
   - Test: `should throw error when startDate format is invalid`
   - Test: `should throw error when endDate format is invalid`
   - Test: `should not throw error when workExperience is valid`
2. **GREEN**: Verificar que la implementación actual funciona
3. **REFACTOR**: Si es necesario

#### Paso 10: Tests para Validator - cv

**Objetivo**: Validar que el validator valida correctamente el objeto cv

**TDD Cycle**:
1. **RED**: Agregar tests en `validator.test.ts`
   - Test: `should not throw error when cv is missing (optional)`
   - Test: `should throw error when cv is not an object`
   - Test: `should throw error when filePath is missing`
   - Test: `should throw error when fileType is missing`
   - Test: `should not throw error when cv is valid`
2. **GREEN**: Verificar que la implementación actual funciona
3. **REFACTOR**: Si es necesario

### Fase 2: Tests de Servicios (Unit Tests con Mocks)

#### Paso 11: Tests para CandidateService - addCandidate

**Objetivo**: Validar la lógica de negocio del servicio de candidatos

**TDD Cycle**:
1. **RED**: Crear `backend/src/application/services/__tests__/candidateService.test.ts`
   - Mock de Prisma Client
   - Mock de validator
   - Test: `should call validateCandidateData with candidateData`
   - Test: `should create candidate in database`
   - Test: `should create educations when provided`
   - Test: `should create workExperiences when provided`
   - Test: `should create resume when cv is provided`
   - Test: `should throw error when email already exists (P2002)`
   - Test: `should throw error when validation fails`
2. **GREEN**: Ajustar implementación si es necesario
3. **REFACTOR**: Mejorar estructura del código

**Archivos**:
- `backend/src/application/services/__tests__/candidateService.test.ts`

#### Paso 12: Tests para FileUploadService - uploadFile

**Objetivo**: Validar la lógica de subida de archivos

**TDD Cycle**:
1. **RED**: Crear `backend/src/application/services/__tests__/fileUploadService.test.ts`
   - Mock de multer
   - Mock de Request y Response
   - Test: `should upload file successfully when file is PDF`
   - Test: `should upload file successfully when file is DOCX`
   - Test: `should return error when file type is invalid`
   - Test: `should return error when file is too large`
   - Test: `should return error when no file is provided`
2. **GREEN**: Ajustar implementación si es necesario
3. **REFACTOR**: Mejorar estructura del código

**Archivos**:
- `backend/src/application/services/__tests__/fileUploadService.test.ts`

### Fase 3: Tests de Controladores (Unit Tests con Mocks)

#### Paso 13: Tests para CandidateController - addCandidateController

**Objetivo**: Validar el controlador de candidatos

**TDD Cycle**:
1. **RED**: Crear `backend/src/presentation/controllers/__tests__/candidateController.test.ts`
   - Mock de Request y Response
   - Mock de candidateService
   - Test: `should return 201 and candidate data when candidate is created successfully`
   - Test: `should return 400 and error message when service throws error`
   - Test: `should handle unknown errors`
2. **GREEN**: Ajustar implementación si es necesario
3. **REFACTOR**: Mejorar estructura del código

**Archivos**:
- `backend/src/presentation/controllers/__tests__/candidateController.test.ts`

### Fase 4: Tests de Integración (Integration Tests)

#### Paso 14: Setup para Tests de Integración

**Objetivo**: Configurar base de datos de test y helpers

**Tareas**:
1. Crear `backend/src/__tests__/helpers/testDatabase.ts` para setup/teardown de DB
2. Crear `backend/src/__tests__/helpers/testHelpers.ts` con funciones auxiliares
3. Configurar Jest para usar base de datos de test
4. Crear script de setup para limpiar DB antes de tests

**Archivos**:
- `backend/src/__tests__/helpers/testDatabase.ts`
- `backend/src/__tests__/helpers/testHelpers.ts`

#### Paso 15: Tests de Integración - POST /candidates

**Objetivo**: Validar el endpoint completo de creación de candidatos

**TDD Cycle**:
1. **RED**: Crear `backend/src/__tests__/integration/candidates.test.ts`
   - Usar supertest para hacer requests HTTP
   - Test: `should create candidate successfully with all fields`
   - Test: `should create candidate with only required fields`
   - Test: `should return 400 when firstName is invalid`
   - Test: `should return 400 when lastName is invalid`
   - Test: `should return 400 when email is invalid`
   - Test: `should return 400 when email already exists`
   - Test: `should create candidate with educations`
   - Test: `should create candidate with workExperiences`
   - Test: `should create candidate with cv`
   - Test: `should return 400 when education data is invalid`
   - Test: `should return 400 when workExperience data is invalid`
2. **GREEN**: Ajustar implementación si es necesario
3. **REFACTOR**: Mejorar estructura del código

**Archivos**:
- `backend/src/__tests__/integration/candidates.test.ts`

**Dependencias adicionales**:
- `supertest` y `@types/supertest`

#### Paso 16: Tests de Integración - POST /upload

**Objetivo**: Validar el endpoint completo de subida de archivos

**TDD Cycle**:
1. **RED**: Crear `backend/src/__tests__/integration/upload.test.ts`
   - Usar supertest para hacer requests HTTP con archivos
   - Test: `should upload PDF file successfully`
   - Test: `should upload DOCX file successfully`
   - Test: `should return 400 when file type is invalid`
   - Test: `should return 400 when no file is provided`
   - Test: `should return 500 when file is too large`
2. **GREEN**: Ajustar implementación si es necesario
3. **REFACTOR**: Mejorar estructura del código

**Archivos**:
- `backend/src/__tests__/integration/upload.test.ts`

## Implementación TDD - Frontend

### Fase 5: Tests de Componentes React (Unit Tests)

#### Paso 17: Tests para AddCandidateForm

**Objetivo**: Validar el formulario de creación de candidatos

**TDD Cycle**:
1. **RED**: Crear `frontend/src/components/__tests__/AddCandidateForm.test.tsx`
   - Mock de candidateService
   - Test: `should render form with all fields`
   - Test: `should validate firstName field`
   - Test: `should validate lastName field`
   - Test: `should validate email field`
   - Test: `should validate phone field`
   - Test: `should submit form with valid data`
   - Test: `should show error message when submission fails`
   - Test: `should add education entry`
   - Test: `should add work experience entry`
   - Test: `should handle file upload`
2. **GREEN**: Ajustar implementación si es necesario
3. **REFACTOR**: Mejorar estructura del código

**Archivos**:
- `frontend/src/components/__tests__/AddCandidateForm.test.tsx`

#### Paso 18: Tests para FileUploader

**Objetivo**: Validar el componente de subida de archivos

**TDD Cycle**:
1. **RED**: Crear `frontend/src/components/__tests__/FileUploader.test.tsx`
   - Mock de fetch/API calls
   - Test: `should render file input`
   - Test: `should upload file successfully`
   - Test: `should show error when file type is invalid`
   - Test: `should show error when upload fails`
2. **GREEN**: Ajustar implementación si es necesario
3. **REFACTOR**: Mejorar estructura del código

**Archivos**:
- `frontend/src/components/__tests__/FileUploader.test.tsx`

#### Paso 19: Tests para RecruiterDashboard

**Objetivo**: Validar el dashboard de reclutadores

**TDD Cycle**:
1. **RED**: Crear `frontend/src/components/__tests__/RecruiterDashboard.test.tsx`
   - Mock de candidateService
   - Test: `should render dashboard`
   - Test: `should display list of candidates`
   - Test: `should handle empty candidate list`
2. **GREEN**: Ajustar implementación si es necesario
3. **REFACTOR**: Mejorar estructura del código

**Archivos**:
- `frontend/src/components/__tests__/RecruiterDashboard.test.tsx`

### Fase 6: Tests de Servicios Frontend (Unit Tests)

#### Paso 20: Tests para candidateService (Frontend)

**Objetivo**: Validar el servicio de API del frontend

**TDD Cycle**:
1. **RED**: Crear `frontend/src/services/__tests__/candidateService.test.ts`
   - Mock de fetch
   - Test: `should create candidate successfully`
   - Test: `should handle API errors`
   - Test: `should handle network errors`
2. **GREEN**: Ajustar implementación si es necesario
3. **REFACTOR**: Mejorar estructura del código

**Archivos**:
- `frontend/src/services/__tests__/candidateService.test.ts`

## Configuración de Cobertura

### Paso 21: Configurar Cobertura de Código

**Objetivo**: Configurar Jest para generar reportes de cobertura

**Tareas**:
1. Agregar configuración de coverage en `backend/jest.config.js`
2. Agregar configuración de coverage en `frontend/jest.config.js`
3. Configurar umbrales mínimos de cobertura (sugerido: 80%)
4. Agregar script para ver cobertura: `npm run test:coverage`

**Archivos a modificar**:
- `backend/jest.config.js`
- `frontend/jest.config.js`
- `backend/package.json` (agregar script)
- `frontend/package.json` (agregar script)

## Checklist de Verificación

### Backend
- [ ] Jest configurado correctamente
- [ ] Tests de validación (validator) - 100% cobertura
- [ ] Tests de servicios (candidateService, fileUploadService) - 100% cobertura
- [ ] Tests de controladores - 100% cobertura
- [ ] Tests de integración para POST /candidates - Casos principales
- [ ] Tests de integración para POST /upload - Casos principales
- [ ] Cobertura de código >= 80%

### Frontend
- [ ] Jest configurado correctamente
- [ ] Tests de componentes (AddCandidateForm, FileUploader, RecruiterDashboard)
- [ ] Tests de servicios (candidateService)
- [ ] Cobertura de código >= 80%

### General
- [ ] Todos los tests pasan con `npm run test` en backend
- [ ] Todos los tests pasan con `npm run test` en frontend
- [ ] Documentación actualizada

## Orden de Ejecución Recomendado

1. **Configuración inicial** (Pasos 1-2)
2. **Tests de validación** (Pasos 3-10) - Base sólida
3. **Tests de servicios** (Pasos 11-12) - Lógica de negocio
4. **Tests de controladores** (Paso 13) - Capa de presentación
5. **Setup de integración** (Paso 14)
6. **Tests de integración** (Pasos 15-16) - Endpoints completos
7. **Tests de frontend** (Pasos 17-20) - Componentes y servicios
8. **Configuración de cobertura** (Paso 21)

## Notas Importantes

1. **Base de datos de test**: Usar la misma base de datos PostgreSQL, limpiar antes de cada test suite
2. **Mocks**: Usar mocks completos para Prisma, HTTP calls, y servicios externos
3. **Cobertura**: Usar la cobertura integrada de Jest
4. **Ejecución**: Todos los tests deben ejecutarse con `npm run test`
5. **Buenas prácticas**:
   - Un test por caso de uso
   - Tests independientes (no dependen de otros)
   - Nombres descriptivos
   - Arrange-Act-Assert pattern
   - Mocks claros y específicos

## Próximos Pasos

Una vez completado este plan, se puede:
1. Agregar más casos edge
2. Optimizar tests lentos
3. Agregar tests de performance si es necesario
4. Documentar patrones de testing para el equipo

