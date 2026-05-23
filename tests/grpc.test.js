const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const { startGreeterServer } = require('../src/grpc/createGreeterServer');
const { createGreeterClient, sayHelloAsync } = require('../src/grpc/createGreeterClient');
const { createProxyApp } = require('../src/http/createProxyApp');

test('the gRPC service returns a greeting', async () => {
  const server = await startGreeterServer({ port: 0 });
  const client = createGreeterClient(server.address);

  try {
    const response = await sayHelloAsync(client, 'TestUser');
    assert.equal(response.message, 'Bonjour, TestUser !');
  } finally {
    client.close();
    await server.close();
  }
});

test('the gRPC service falls back to inconnu for blank names', async () => {
  const server = await startGreeterServer({ port: 0 });
  const client = createGreeterClient(server.address);

  try {
    const response = await sayHelloAsync(client, '   ');
    assert.equal(response.message, 'Bonjour, inconnu !');
  } finally {
    client.close();
    await server.close();
  }
});

test('the HTTP reverse proxy forwards requests to gRPC', async () => {
  const server = await startGreeterServer({ port: 0 });
  const proxy = createProxyApp({ grpcAddress: server.address });

  try {
    const response = await request(proxy.app)
      .get('/hello')
      .query({ name: 'Firas' })
      .expect(200);

    assert.equal(response.body.message, 'Bonjour, Firas !');
  } finally {
    proxy.close();
    await server.close();
  }
});
