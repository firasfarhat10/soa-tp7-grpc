const grpc = require('@grpc/grpc-js');
const { loadHelloProto } = require('./loadHelloProto');

function createGreeterClient(address) {
  const helloProto = loadHelloProto();
  return new helloProto.Greeter(address, grpc.credentials.createInsecure());
}

function sayHelloAsync(client, name) {
  return new Promise((resolve, reject) => {
    client.sayHello({ name }, (error, response) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(response);
    });
  });
}

module.exports = { createGreeterClient, sayHelloAsync };
