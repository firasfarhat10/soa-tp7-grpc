const express = require('express');
const { createGreeterClient, sayHelloAsync } = require('../grpc/createGreeterClient');

function createProxyApp(options = {}) {
  const grpcAddress = options.grpcAddress ?? '127.0.0.1:50051';
  const client = createGreeterClient(grpcAddress);
  const app = express();

  app.get('/', (_request, response) => {
    response.json({
      message: 'Reverse proxy HTTP vers le service gRPC Greeter',
      endpoint: 'GET /hello?name=VotreNom',
      grpcAddress,
    });
  });

  app.get('/hello', async (request, response) => {
    try {
      const result = await sayHelloAsync(client, request.query.name ?? '');
      response.json(result);
    } catch (error) {
      response.status(502).json({
        error: error.message,
      });
    }
  });

  return {
    app,
    close: () => client.close(),
  };
}

module.exports = { createProxyApp };
