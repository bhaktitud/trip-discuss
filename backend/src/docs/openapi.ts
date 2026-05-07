export const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'Trip Discuss API',
    version: '1.0.0',
    description: 'API documentation for Trip Discuss backend',
  },
  servers: [{ url: 'http://localhost:4000', description: 'Local server' }],
  paths: {
    '/api/v1/auth/register': {
      post: {
        summary: 'Register a new user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string', minLength: 6 },
                },
                required: ['email', 'password'],
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'User created successfully',
            content: {
              'application/json': {
                schema: { type: 'object' },
              },
            },
          },
        },
      },
    },
    '/api/v1/auth/login': {
      post: {
        summary: 'Authenticate user and return JWT token',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string', minLength: 6 },
                },
                required: ['email', 'password'],
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Authenticated successfully',
          },
        },
      },
    },
    '/api/v1/trips': {
      get: {
        summary: 'List all trips',
        responses: {
          '200': { description: 'List of trips' },
        },
      },
      post: {
        summary: 'Create a trip',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  title: { type: 'string' },
                  description: { type: 'string' },
                  minParticipants: { type: 'integer' },
                  maxParticipants: { type: 'integer' },
                  status: { type: 'string', enum: ['draft', 'open', 'confirmed', 'full', 'cancelled'] },
                },
                required: ['title', 'description', 'minParticipants', 'maxParticipants'],
              },
            },
          },
        },
        responses: {
          '201': { description: 'Trip created' },
        },
      },
    },
    '/api/v1/trips/{tripId}': {
      get: {
        summary: 'Get trip detail',
        parameters: [{ name: 'tripId', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'Trip detail' },
        },
      },
    },
    '/api/v1/trips/{tripId}/departures': {
      get: {
        summary: 'List departures for a trip',
        parameters: [{ name: 'tripId', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'List of departures' },
        },
      },
      post: {
        summary: 'Create a departure for a trip (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'tripId', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  departureDate: { type: 'string', format: 'date-time' },
                  minParticipants: { type: 'integer' },
                  maxParticipants: { type: 'integer' },
                  status: { type: 'string', enum: ['open', 'confirmed', 'full', 'cancelled'] },
                },
                required: ['departureDate', 'minParticipants', 'maxParticipants'],
              },
            },
          },
        },
        responses: {
          '201': { description: 'Departure created' },
          '403': { description: 'Admin access required' },
        },
      },
    },
    '/api/v1/departures/{departureId}': {
      put: {
        summary: 'Update a departure (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'departureId', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  departureDate: { type: 'string', format: 'date-time' },
                  minParticipants: { type: 'integer' },
                  maxParticipants: { type: 'integer' },
                  status: { type: 'string', enum: ['open', 'confirmed', 'full', 'cancelled'] },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Departure updated' },
          '403': { description: 'Admin access required' },
        },
      },
      delete: {
        summary: 'Delete a departure (Admin only)',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'departureId', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '200': { description: 'Departure deleted' },
          '403': { description: 'Admin access required' },
        },
      },
    },
    '/api/v1/departures/{departureId}/join': {
      post: {
        summary: 'Join a specific departure',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'departureId', in: 'path', required: true, schema: { type: 'string' } }],
        responses: {
          '201': { description: 'Joined departure successfully' },
        },
      },
    },
    '/api/v1/payments/{paymentId}/pay': {
      post: {
        summary: 'Pay deposit for a payment record',
        security: [{ bearerAuth: [] }],
        parameters: [{ name: 'paymentId', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }],
        responses: {
          '200': { description: 'Payment marked as paid' },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
};
