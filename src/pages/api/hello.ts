import type { NextApiRequest, NextApiResponse } from 'next'
import { profile } from '@/data/portfolioData'

type Data = {
  name: string
  role: string
  email: string
}

export default function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  res.status(200).json({
    name: profile.fullName,
    role: profile.title,
    email: profile.email,
  })
}
