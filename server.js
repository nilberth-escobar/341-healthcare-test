// server.js
const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db');
require('./config/passport');
const swaggerUi = require('swagger-ui-express');
const swaggerDoc = require('./swagger.json');

const authRoutes = require('./routes/authRoutes');
const patientRoutes = require('./routes/patientRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const medicalRecordRoutes = require('./routes/medicalRecordRoutes');
const prescriptionRoutes = require('./routes/prescriptionRoutes');
const labOrderRoutes = require('./routes/labOrderRoutes');

//dotenv.config();

const app = express();
app.use(express.json());

connectDB();

app.use('/auth', authRoutes);
app.use('/patients', patientRoutes);
app.use('/doctors', doctorRoutes);
app.use('/appointments', appointmentRoutes);
app.use('/medicalRecords', medicalRecordRoutes);
app.use('/prescriptions', prescriptionRoutes);
app.use('/labOrders', labOrderRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));