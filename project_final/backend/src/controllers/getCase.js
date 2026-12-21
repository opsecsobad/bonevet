import { database } from '../database/database.js'

export function getCase(req, res) {
    const caseId = Number(req.params.id)
    const caseRow = database.prepare('SELECT * FROM cases WHERE id = ?').get(caseId)
    if (!caseRow) {
        res.status(404).json({ error: 'Rasti nuk u gjet.' })
        return
    }

    const suspectRows = database.prepare('SELECT * FROM suspects WHERE case_id = ? ORDER BY id').all(caseId)
    const suspects = []
    for (let i = 0; i < suspectRows.length; i++) {
        suspects.push({
            id: suspectRows[i].id,
            name: suspectRows[i].name,
            description: suspectRows[i].description,
            stress: suspectRows[i].stress,
            cracked: suspectRows[i].cracked === 1
        })
    }

    const locationRows = database.prepare('SELECT * FROM locations WHERE case_id = ? ORDER BY id').all(caseId)
    const locations = []
    for (let i = 0; i < locationRows.length; i++) {
        const foundRow = database
            .prepare('SELECT COUNT(*) AS foundCount FROM evidence WHERE location_id = ? AND found = 1')
            .get(locationRows[i].id)
        locations.push({
            id: locationRows[i].id,
            name: locationRows[i].name,
            searched: foundRow.foundCount > 0
        })
    }

    const evidenceRows = database
        .prepare('SELECT evidence.id, evidence.description, locations.name AS locationName FROM evidence JOIN locations ON evidence.location_id = locations.id WHERE evidence.case_id = ? AND evidence.found = 1 ORDER BY evidence.id')
        .all(caseId)
    const foundEvidence = []
    for (let i = 0; i < evidenceRows.length; i++) {
        foundEvidence.push({
            id: evidenceRows[i].id,
            description: evidenceRows[i].description,
            locationName: evidenceRows[i].locationName
        })
    }

    const messageRows = database
        .prepare('SELECT id, suspect_id, role, content FROM messages WHERE case_id = ? ORDER BY id')
        .all(caseId)
    const messages = []
    for (let i = 0; i < messageRows.length; i++) {
        messages.push({
            id: messageRows[i].id,
            suspectId: messageRows[i].suspect_id,
            role: messageRows[i].role,
            content: messageRows[i].content
        })
    }

    res.json({
        id: caseRow.id,
        setting: caseRow.setting,
        briefing: caseRow.briefing,
        status: caseRow.status,
        suspects: suspects,
        locations: locations,
        foundEvidence: foundEvidence,
        messages: messages
    })
}
