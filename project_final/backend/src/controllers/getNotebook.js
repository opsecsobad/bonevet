import { database } from '../database/database.js'

export function getNotebook(req, res) {
    const caseId = Number(req.params.id)
    const caseRow = database.prepare('SELECT id FROM cases WHERE id = ?').get(caseId)
    if (!caseRow) {
        res.status(404).json({ error: 'Rasti nuk u gjet.' })
        return
    }

    const suspectRows = database.prepare('SELECT id, name FROM suspects WHERE case_id = ? ORDER BY id').all(caseId)
    const notebook = []

    for (let i = 0; i < suspectRows.length; i++) {
        const claimRows = database
            .prepare('SELECT id, claim_text FROM claims WHERE suspect_id = ? ORDER BY id')
            .all(suspectRows[i].id)
        const claims = []
        for (let j = 0; j < claimRows.length; j++) {
            claims.push({
                id: claimRows[j].id,
                claimText: claimRows[j].claim_text
            })
        }
        notebook.push({
            suspectId: suspectRows[i].id,
            suspectName: suspectRows[i].name,
            claims: claims
        })
    }

    res.json({ notebook: notebook })
}
