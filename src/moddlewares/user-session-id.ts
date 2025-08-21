import type { FastifyRequest, FastifyReply } from "fastify"
import { db } from "../../database/db-config.ts"

export const userSessionId = async (req: FastifyRequest, rep: FastifyReply) => {
  const sessionId = req.cookies.session_id
  if (!sessionId) return rep.status(401).send()

  const user = await db('users').where({ session_id: sessionId }).first()
  if (!user) return rep.status(401).send({ error: 'Unauthorized' })
  req.user = {
    id: user.id,
    session_id: user.session_id
  }
}
