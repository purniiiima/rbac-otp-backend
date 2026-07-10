const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "RBAC OTP Authentication API",
      version: "1.0.0",
      description:
        "Backend Assignment - OTP Authentication with RBAC and Logging",
    },

    servers: [
      {
        url: "http://localhost:8000",
        description: "Local Server",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },

      schemas: {
        User: {
          type: "object",
          properties: {
            _id: {
              type: "string",
            },

            name: {
              type: "string",
            },

            mobile: {
              type: "string",
            },

            role: {
              type: "string",
              example: "ADMIN",
            },

            isActive: {
              type: "boolean",
            },
          },
        },
      },
    },

    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  apis: [
    "./src/swagger/*.js"
  ],
};

module.exports = swaggerJsdoc(options);