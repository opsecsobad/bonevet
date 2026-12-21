import express from 'express'
import { caseRoutes } from './routes/caseRoutes.js'
import { handleErrors } from './utils/handleErrors.js'

export const app = express()
app.use(express.json())
app.use(caseRoutes)
app.use(handleErrors)
