import fastify from "fastify";

const server = fastify();

server.get("/ping", async () => {
  return "pong\n";
});
server.get("/health", async (_request, reply) => {
  return reply.status(201).send();
});

server.listen({ port: 8080 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});
