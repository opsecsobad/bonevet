import { makeCase } from '../game/makeCase.js'
import { saveCase } from '../game/saveCase.js'
import { logInfo } from '../utils/logger.js'

export async function createCase(req, res) {
    const truth = await makeCase()
    const caseId = saveCase(truth)
    logInfo('Saved case ' + caseId)
    res.json({ caseId: caseId })
}
