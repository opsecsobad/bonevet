import express from 'express'
import { createCase } from '../controllers/createCase.js'
import { getCase } from '../controllers/getCase.js'
import { searchLocation } from '../controllers/searchLocation.js'
import { askSuspect } from '../controllers/askSuspect.js'
import { confrontSuspect } from '../controllers/confrontSuspect.js'
import { getNotebook } from '../controllers/getNotebook.js'
import { accuseSuspect } from '../controllers/accuseSuspect.js'

export const caseRoutes = express.Router()

caseRoutes.post('/cases', createCase)
caseRoutes.get('/cases/:id', getCase)
caseRoutes.post('/cases/:id/search', searchLocation)
caseRoutes.post('/cases/:id/suspects/:suspectId/ask', askSuspect)
caseRoutes.post('/cases/:id/suspects/:suspectId/confront', confrontSuspect)
caseRoutes.get('/cases/:id/notebook', getNotebook)
caseRoutes.post('/cases/:id/accuse', accuseSuspect)
