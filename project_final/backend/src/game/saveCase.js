import { database } from '../database/database.js'

export function saveCase(truth) {
    const caseResult = database
        .prepare('INSERT INTO cases (setting, briefing, truth_json, status) VALUES (?, ?, ?, ?)')
        .run(truth.setting, truth.briefing, JSON.stringify(truth), 'open')
    const caseId = Number(caseResult.lastInsertRowid)

    for (let i = 0; i < truth.suspects.length; i++) {
        const suspect = truth.suspects[i]
        const knowledge = {
            whatTheyReallyDid: suspect.whatTheyReallyDid,
            thingsTheyKnow: suspect.thingsTheyKnow
        }
        database
            .prepare('INSERT INTO suspects (case_id, name, description, persona, knowledge_json, secrets_json, cover_story, stress, cracked) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
            .run(caseId, suspect.name, suspect.description, suspect.persona, JSON.stringify(knowledge), JSON.stringify(suspect.secrets), suspect.coverStory, 0, 0)
    }

    for (let i = 0; i < truth.locations.length; i++) {
        const location = truth.locations[i]
        const locationResult = database
            .prepare('INSERT INTO locations (case_id, name, description) VALUES (?, ?, ?)')
            .run(caseId, location.name, location.description)
        const locationId = Number(locationResult.lastInsertRowid)

        for (let j = 0; j < location.evidence.length; j++) {
            database
                .prepare('INSERT INTO evidence (case_id, location_id, description, found) VALUES (?, ?, ?, ?)')
                .run(caseId, locationId, location.evidence[j].description, 0)
        }
    }

    return caseId
}
