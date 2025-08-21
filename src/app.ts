import { userRouters } from "./modules/user-routes.ts";
import { validatorCompiler } from "fastify-type-provider-zod";
import { mealsRoutes } from "./modules/meals-routes.ts";
import fastify from "fastify";
import cookie from '@fastify/cookie'

export const app = fastify()
app.register(cookie)
app.setValidatorCompiler(validatorCompiler)
app.register(userRouters, { prefix: '/users' })
app.register(mealsRoutes, { prefix: '/meals' })