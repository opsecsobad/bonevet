import { logError } from './logger.js'

export function handleErrors(error, req, res, next) {
    logError(req.method + ' ' + req.path + ' failed: ' + error.message)
    if (res.headersSent) {
        next(error)
        return
    }
    res.status(500).json({ error: 'Diçka shkoi keq: ' + error.message })
}
