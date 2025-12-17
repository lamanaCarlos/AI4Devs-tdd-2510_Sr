# Prompts de la Conversación - TDD Implementation Plan

## Prompt Inicial del Usuario

```
Eres un experto en TTD (Test Driven Development)
Analizando el @README.md genera un plan paso a paso para poder ejecutar cada uno de los requerimientos del proyecto.
La tecnologia para el testeo sera "jest" y la ejecución de los test tanto para front como back sera "npm run test".
Aplica buenas practicas en la implementación.
Preguntame las dudas que puedan surgirte para aclararlas 
Ve anotando los prompts usados en esta conversación en un archivo prompts.md en la rais del proyecto.
```

1. **Base de datos de test:** Usamos PostgreSQL, no hay entorno separado, tiene que ser en el mismo proyecto
2. **Cobertura de código:** Usar la cobertura integrada de Jest
3. **Tests E2E:** Solo unit e integration tests
4. **Mocks y Stubs:** Usa mocks completos, las llamadas HTTP también con mocks
5. **CI/CD:** Los tests se ejecutan manualmente usando el comando "npm run test"
6. **Prioridades:** No hay funcionalidades críticas

