import { database } from '../database/database.js'
import { talkToSuspect } from '../game/talkToSuspect.js'

export async function askSuspect(req, res) {
    const caseId = Number(req.params.id)
    const suspectId = Number(req.params.suspectId)

    let question = ''
    if (typeof req.body.question === 'string') {
        question = req.body.question.trim()
    }
    if (question === '') {
        res.status(400).json({ error: 'Shkruaj një pyetje.' })
        return
    }
    if (question.length > 500) {
        res.status(400).json({ error: 'Pyetja është shumë e gjatë. Shkurtoje nën 500 shkronja.' })
        return
    }

    const caseRow = database.prepare('SELECT * FROM cases WHERE id = ?').get(caseId)
    if (!caseRow) {
        res.status(404).json({ error: 'Rasti nuk u gjet.' })
        return
    }
    if (caseRow.status !== 'open') {
        res.status(400).json({ error: 'Ky rast është mbyllur.' })
        return
    }

    const suspectRow = database
        .prepare('SELECT * FROM suspects WHERE id = ? AND case_id = ?')
        .get(suspectId, caseId)
    if (!suspectRow) {
        res.status(404).json({ error: 'I dyshuari nuk u gjet.' })
        return
    }

    const result = await talkToSuspect(caseRow, suspectRow, question, null)
    res.json(result)
}
