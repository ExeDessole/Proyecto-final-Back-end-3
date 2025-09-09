const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();

app.use(express.json());

// Swagger setup
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Backend III API',
      version: '1.0.0',
    },
  },
  apis: ['./routers/*.js'],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la API Backend III. Visita /api-docs para la documentación.' });
});

// Routers
const adoptionRouter = require('./routers/adoption.router');
const usersRouter = require('./routers/users.router');

app.use('/adoption', adoptionRouter);
app.use('/users', usersRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});