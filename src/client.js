const { createGreeterClient, sayHelloAsync } = require('./grpc/createGreeterClient');

async function start() {
  const grpcAddress = process.env.GRPC_ADDRESS || '127.0.0.1:50051';
  const client = createGreeterClient(grpcAddress);

  try {
    const response = await sayHelloAsync(client, process.env.HELLO_NAME || 'TestUser');
    console.log('Reponse du serveur :', response.message);
  } finally {
    client.close();
  }
}

start().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
