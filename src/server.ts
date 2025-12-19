import fastify from "fastify";
import fastifyCors from "@fastify/cors";
import path from "path";
import { AllRoutesRegister } from "./AllRoutesRegister.js";
import Multipart from "@fastify/multipart";
import fastifyStatic from "@fastify/static";

const app = fastify();

const start = async () => {
  await app.register(fastifyCors, {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });

  const __dirname = path.resolve();

  await app.register(fastifyStatic, {
    root: path.join(__dirname, 'uploads'),
    prefix: '/uploads/',
  });

  await app.register(Multipart);
  await app.register(AllRoutesRegister);

  try {
    await app.listen({ port: 3333, host: "0.0.0.0" });
    console.log("Servidor rodando na porta 3333");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();
