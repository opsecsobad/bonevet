import { database } from '../database/database.js'
import { askGeminiForJson } from '../ai/askGeminiForJson.js'
import { makeConfrontSystemText, makeConfrontUserText } from '../prompts/confrontPrompt.js'
import { talkToSuspect } from '../game/talkToSuspect.js'

export async function confrontSuspect(req, res) {
    const caseId = Number(req.params.id)
    const suspectId = Number(req.params.suspectId)
    const evidenceId = Number(req.body.evidenceId)
    const claimId = Number(req.body.claimId)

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
    if (suspectRow.cracked === 1) {
        res.status(400).json({ error: suspectRow.name + ' është thyer tashmë.' })
        return
    }

    const evidenceRow = database
        .prepare('SELECT * FROM evidence WHERE id = ? AND case_id = ? AND found = 1')
        .get(evidenceId, caseId)
    if (!evidenceRow) {
        res.status(400).json({ error: 'Zgjidh një provë që ke gjetur.' })
        return
    }

    const claimRow = database
        .prepare('SELECT * FROM claims WHERE id = ? AND case_id = ? AND suspect_id = ?')
        .get(claimId, caseId, suspectId)
    if (!claimRow) {
        res.status(400).json({ error: 'Zgjidh një deklaratë të këtij të dyshuari.' })
        return
    }

    const oldConfrontation = database
        .prepare('SELECT * FROM confrontations WHERE suspect_id = ? AND evidence_id = ? AND claim_id = ?')
        .get(suspectId, evidenceId, claimId)
    if (oldConfrontation) {
        res.status(400).json({ error: 'Këtë provë e ke përdorur tashmë kundër kësaj deklarate.' })
        return
    }

    const judgement = await askGeminiForJson(
        makeConfrontSystemText(),
        makeConfrontUserText(evidenceRow.description, claimRow.claim_text)
    )
    const contradicts = judgement.contradicts === true

    let contradictsNumber = 0
    if (contradicts) {
        contradictsNumber = 1
    }
    database
        .prepare('INSERT INTO confrontations (case_id, suspect_id, evidence_id, claim_id, contradicts) VALUES (?, ?, ?, ?, ?)')
        .run(caseId, suspectId, evidenceId, claimId, contradictsNumber)

    let newStress = suspectRow.stress
    let justCracked = false
    if (contradicts) {
        newStress = newStress + 25
        if (newStress >= 100) {
            newStress = 100
            justCracked = true
        }
    }

    let crackedNumber = 0
    if (justCracked) {
        crackedNumber = 1
    }
    database
        .prepare('UPDATE suspects SET stress = ?, cracked = ? WHERE id = ?')
        .run(newStress, crackedNumber, suspectId)

    const updatedSuspectRow = database.prepare('SELECT * FROM suspects WHERE id = ?').get(suspectId)

    let secretToReveal = null
    if (justCracked) {
        const secrets = JSON.parse(suspectRow.secrets_json)
        secretToReveal = secrets[0]
    }

    const detectiveText = 'Shiko këtë provë: ' + evidenceRow.description + ' Por ti më the: ' + claimRow.claim_text + ' Si e shpjegon?'
    const talkResult = await talkToSuspect(caseRow, updatedSuspectRow, detectiveText, secretToReveal)

    let reason = ''
    if (typeof judgement.reason === 'string') {
        reason = judgement.reason
    }

    res.json({
        contradicts: contradicts,
        reason: reason,
        stress: newStress,
        cracked: justCracked,
        answer: talkResult.answer,
        newClaims: talkResult.newClaims
    })
}
