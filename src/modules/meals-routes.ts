import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import z from "zod"
import { userSessionId } from "../moddlewares/user-session-id.ts"
import { db } from "../../database/db-config.ts"

export const mealsRoutes: FastifyPluginAsyncZod = async (server) => {
  server.post('/', {
    preHandler: [userSessionId],
    schema: {
      body: z.object({
        name: z.string(),
        description: z.string(),
        datetime: z.coerce.date(),
        is_on_diet: z.boolean(),
      })
    }
  }, async (req, rep) => {
    await db('meals').insert({
      is_on_diet: req.body.is_on_diet,
      description: req.body.description,
      name: req.body.name,
      datetime: req.body.datetime.toDateString(),
      user_id: req.user!.id,
    })
    rep.status(201).send()
  })


  server.get('/', {
    preHandler: [userSessionId],

  }, async (req, rep) => {
    const res = await db('meals').select().where('user_id', req.user?.id!)
    rep.status(200).send({
      data: res,
    })
  })


  server.get('/:id', {
    preHandler: [userSessionId],
    schema: {
      params: z.object({
        id: z.coerce.number(),
      })
    }
  }, async (req, rep) => {
    const res = await db('meals').select().where({
      'user_id': req.user!.id,
      'id': req.params.id
    }).first()
    rep.status(200).send({
      data: res
    })
  })

  server.delete('/:id', {
    preHandler: [userSessionId],
    schema: {
      params: z.object({
        id: z.coerce.number(),
      })
    }
  }, async (req, rep) => {
    const res = await db('meals').delete().where({
      'user_id': req.user!.id,
      'id': req.params.id
    })
    rep.status(200).send({
      data: res
    })
  })


  server.put('/:id', {
    preHandler: [userSessionId],
    schema: {
      params: z.object({
        id: z.coerce.number(),
      }),
      body: z.object({
        name: z.string(),
        description: z.string(),
        datetime: z.coerce.date(),
        isOnDiet: z.boolean(),
      })
    }
  }, async (req, rep) => {
    const res = await db('meals').update({
      is_on_diet: req.body.isOnDiet,
      description: req.body.description,
      name: req.body.name,
      user_id: req.user!.id,
      datetime: req.body.datetime.toDateString(),
    }).where({
      'user_id': req.user!.id,
      'id': req.params.id
    })
    rep.status(200).send({
      data: res
    })
  })
}