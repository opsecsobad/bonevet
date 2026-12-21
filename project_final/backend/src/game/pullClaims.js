import { askGeminiForJson } from '../ai/askGeminiForJson.js'
import { makeClaimsSystemText, makeClaimsUserText } from '../prompts/claimsPrompt.js'
import { database } from '../database/database.js'
import { logError } from '../utils/logger.js'

export async function pullClaims(caseId, suspectRow, messageId, detectiveText, answerText) {
    let result = null
    try {
        result = await askGeminiForJson(makeClaimsSystemText(), makeClaimsUserText(suspectRow.name, detectiveText, answerText))
    } catch (error) {
        logError('Could not pull claims: ' + error.message)
        return []
    }

    if (!result || !Array.isArray(result.claims)) {
        return []
    }

    const savedClaims = []
    for (let i = 0; i < result.claims.length; i++) {
        const claimText = result.claims[i]
        if (typeof claimText !== 'string' || claimText.trim() === '') {
            continue
        }
        const insertResult = database
            .prepare('INSERT INTO claims (case_id, suspect_id, message_id, claim_text) VALUES (?, ?, ?, ?)')
            .run(caseId, suspectRow.id, messageId, claimText.trim())
        savedClaims.push({
            id: Number(insertResult.lastInsertRowid),
            claimText: claimText.trim()
        })
    }

    return savedClaims
}
