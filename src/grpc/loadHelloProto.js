const path = require('node:path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

function loadHelloProto() {
  const protoPath = path.join(__dirname, '..', '..', 'proto', 'hello.proto');
  const packageDefinition = protoLoader.loadSync(protoPath, {
    keepCase: false,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
  });

  return grpc.loadPackageDefinition(packageDefinition).hello;
}

module.exports = { loadHelloProto };
