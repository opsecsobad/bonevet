import { askGemini } from '../ai/askGemini.js'
import { makeSuspectSystemText, makeSuspectUserText } from '../prompts/suspectPrompt.js'
import { database } from '../database/database.js'
import { pullClaims } from './pullClaims.js'

export async function talkToSuspect(caseRow, suspectRow, detectiveText, secretToReveal) {
    const pastMessages = database
        .prepare('SELECT role, content FROM messages WHERE case_id = ? AND suspect_id = ? ORDER BY id')
        .all(caseRow.id, suspectRow.id)

    const otherSuspects = database
        .prepare('SELECT name FROM suspects WHERE case_id = ? AND id != ?')
        .all(caseRow.id, suspectRow.id)
    const otherSuspectNames = []
    for (let i = 0; i < otherSuspects.length; i++) {
        otherSuspectNames.push(otherSuspects[i].name)
    }

    const systemText = makeSuspectSystemText(caseRow, suspectRow, otherSuspectNames, secretToReveal)
    const userText = makeSuspectUserText(pastMessages, detectiveText)
    const answerText = await askGemini(systemText, userText, false)

    database
        .prepare('INSERT INTO messages (case_id, suspect_id, role, content) VALUES (?, ?, ?, ?)')
        .run(caseRow.id, suspectRow.id, 'detective', detectiveText)

    const answerResult = database
        .prepare('INSERT INTO messages (case_id, suspect_id, role, content) VALUES (?, ?, ?, ?)')
        .run(caseRow.id, suspectRow.id, 'suspect', answerText)
    const answerMessageId = Number(answerResult.lastInsertRowid)

    const newClaims = await pullClaims(caseRow.id, suspectRow, answerMessageId, detectiveText, answerText)

    return {
        answer: answerText,
        newClaims: newClaims
    }
}
