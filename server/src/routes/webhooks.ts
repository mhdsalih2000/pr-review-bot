import { Router } from 'express'
import type { Request, Response } from 'express'

const router = Router()

router.post('/github', (req: Request, res: Response) => {
  const event = req.headers['x-github-event']
  const payload = req.body

  console.log('Event received:', event)
  console.log('PR Title:', payload.pull_request?.title)
  console.log('Action:', payload.action)

  res.status(200).send('ok')
})

export default router