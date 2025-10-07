// swag.js
const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Hospital Management System API',
    description: 'API for managing healthcare operations',
    version: '1.0.0',
  },
  host: 'localhost:3000',
  schemes: ['http'],
  securityDefinitions: {
    bearerAuth: {
      type: 'apiKey',
      name: 'Authorization',
      scheme: 'bearer',
      in: 'header',
    },
  },
};

const outputFile = './swagger.json';
const endpointsFiles = ['./routes/authRoutes.js', './routes/patientRoutes.js', './routes/doctorRoutes.js', './routes/appointmentRoutes.js', './routes/medicalRecordRoutes.js', './routes/prescriptionRoutes.js', './routes/labOrderRoutes.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);