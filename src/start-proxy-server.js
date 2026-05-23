const { createProxyApp } = require('./http/createProxyApp');

async function start() {
  const grpcAddress = process.env.GRPC_ADDRESS || '127.0.0.1:50051';
  const port = Number(process.env.HTTP_PORT || 3000);
  const { app } = createProxyApp({ grpcAddress });

  app.listen(port, () => {
    console.log(`Reverse proxy HTTP demarre sur http://127.0.0.1:${port}`);
    console.log(`Proxy vers le service gRPC ${grpcAddress}`);
  });
}

start().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
