import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { db } from "../../database/db-config.ts";
import z from "zod";
import { userSessionId } from "../moddlewares/user-session-id.ts";


export const userRouters: FastifyPluginAsyncZod = async (server) => {
  server.post('/', {
    schema: {
      body: z.object({ name: z.string() })
    }
  }, async (req, rep) => {
    const uuid = crypto.randomUUID()
    rep.cookie('session_id', uuid, { path: '/' })
    await db('users').insert({
      name: req.body.name,
      session_id: uuid,
    })
    rep.status(201).send()
  })
}