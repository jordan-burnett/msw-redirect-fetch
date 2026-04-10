/**
 * @vitest-environment node
 */

import Fastify from 'fastify'

let serverUrl: string

beforeAll(async () => {
  const fastify = Fastify()

  fastify.get('/user', async (request, reply) => {
    return reply.redirect('https://api.example.com/user')
  })

  serverUrl = await fastify.listen()
})

it('fetches the user info', async () => {
  const response = await fetch(serverUrl + '/user')

  expect(response.status).toBe(200)
  expect(response.statusText).toBe('OK')
  expect(await response.json()).toEqual({
    firstName: 'John',
    lastName: 'Maverick',
  })
})
