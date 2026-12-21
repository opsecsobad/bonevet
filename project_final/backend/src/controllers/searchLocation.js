import { database } from '../database/database.js'

export function searchLocation(req, res) {
    const caseId = Number(req.params.id)
    const locationId = Number(req.body.locationId)

    const locationRow = database
        .prepare('SELECT * FROM locations WHERE id = ? AND case_id = ?')
        .get(locationId, caseId)
    if (!locationRow) {
        res.status(404).json({ error: 'Vendi nuk u gjet.' })
        return
    }

    database.prepare('UPDATE evidence SET found = 1 WHERE location_id = ?').run(locationId)

    const evidenceRows = database
        .prepare('SELECT id, description FROM evidence WHERE location_id = ? ORDER BY id')
        .all(locationId)
    const evidence = []
    for (let i = 0; i < evidenceRows.length; i++) {
        evidence.push({
            id: evidenceRows[i].id,
            description: evidenceRows[i].description
        })
    }

    res.json({
        locationName: locationRow.name,
        locationDescription: locationRow.description,
        evidence: evidence
    })
}
