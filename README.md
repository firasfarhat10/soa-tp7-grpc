# TP7 - Introduction a gRPC

## Objectif

Ce TP presente un service gRPC `Greeter`, un client Node.js, et un reverse proxy HTTP qui redirige les requetes vers le service gRPC.

## Technologies

- Node.js
- @grpc/grpc-js
- @grpc/proto-loader
- Express
- Supertest

## Fonctionnalites

- Definition du contrat gRPC dans `hello.proto`
- Serveur gRPC avec methode `SayHello`
- Client gRPC Node.js
- Reverse proxy HTTP `GET /hello?name=...`
- Tests sur le service gRPC et le proxy

## Installation

```bash
npm install
```

## Lancement

Terminal 1 :

```bash
npm run start:grpc
```

Terminal 2 :

```bash
npm run start:proxy
```

Client :

```bash
npm run start:client
```

## Tests

```bash
npm test
```

## Auteur

- Firas Farhat
