const grpc = require('@grpc/grpc-js');
const { loadHelloProto } = require('./loadHelloProto');

function sayHello(call, callback) {
  const rawName = call.request?.name ?? '';
  const name = String(rawName).trim() || 'inconnu';
  callback(null, { message: `Bonjour, ${name} !` });
}

async function startGreeterServer(options = {}) {
  const helloProto = loadHelloProto();
  const server = new grpc.Server();
  const host = options.host ?? '127.0.0.1';
  const requestedPort = options.port ?? 50051;

  server.addService(helloProto.Greeter.service, {
    sayHello,
  });

  const port = await new Promise((resolve, reject) => {
    server.bindAsync(
      `${host}:${requestedPort}`,
      grpc.ServerCredentials.createInsecure(),
      (error, boundPort) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(boundPort);
      },
    );
  });

  return {
    server,
    address: `${host}:${port}`,
    port,
    close: () =>
      new Promise((resolve) => {
        server.tryShutdown(() => resolve());
      }),
  };
}

module.exports = { sayHello, startGreeterServer };
