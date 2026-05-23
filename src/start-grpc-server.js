const { startGreeterServer } = require('./grpc/createGreeterServer');

async function start() {
  const port = Number(process.env.GRPC_PORT || 50051);
  const system = await startGreeterServer({ port });
  console.log(`Serveur gRPC demarre sur ${system.address}`);
}

start().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
