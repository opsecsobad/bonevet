import { database } from '../database/database.js'
import { askGeminiForJson } from '../ai/askGeminiForJson.js'
import { makeAccuseSystemText, makeAccuseUserText } from '../prompts/accusePrompt.js'

export async function accuseSuspect(req, res) {
    const caseId = Number(req.params.id)
    const suspectId = Number(req.body.suspectId)

    let motive = ''
    if (typeof req.body.motive === 'string') {
        motive = req.body.motive.trim()
    }
    let method = ''
    if (typeof req.body.method === 'string') {
        method = req.body.method.trim()
    }
    if (motive === '' || method === '') {
        res.status(400).json({ error: 'Shkruaj motivin dhe mënyrën.' })
        return
    }

    const caseRow = database.prepare('SELECT * FROM cases WHERE id = ?').get(caseId)
    if (!caseRow) {
        res.status(404).json({ error: 'Rasti nuk u gjet.' })
        return
    }
    if (caseRow.status !== 'open') {
        res.status(400).json({ error: 'Akuzën për këtë rast e ke bërë tashmë.' })
        return
    }

    const suspectRow = database
        .prepare('SELECT * FROM suspects WHERE id = ? AND case_id = ?')
        .get(suspectId, caseId)
    if (!suspectRow) {
        res.status(404).json({ error: 'I dyshuari nuk u gjet.' })
        return
    }

    const truth = JSON.parse(caseRow.truth_json)
    const suspectRight = suspectRow.name === truth.killer

    const grade = await askGeminiForJson(
        makeAccuseSystemText(),
        makeAccuseUserText(truth.motive, truth.method, motive, method)
    )
    const motiveRight = grade.motiveCorrect === true
    const methodRight = grade.methodCorrect === true

    let correct = false
    if (suspectRight && motiveRight && methodRight) {
        correct = true
    }

    let correctNumber = 0
    let newStatus = 'failed'
    if (correct) {
        correctNumber = 1
        newStatus = 'solved'
    }

    database
        .prepare('INSERT INTO accusations (case_id, suspect_id, motive, method, correct) VALUES (?, ?, ?, ?, ?)')
        .run(caseId, suspectId, motive, method, correctNumber)
    database.prepare('UPDATE cases SET status = ? WHERE id = ?').run(newStatus, caseId)

    res.json({
        correct: correct,
        suspectRight: suspectRight,
        motiveRight: motiveRight,
        methodRight: methodRight,
        accusedName: suspectRow.name,
        truth: {
            victim: truth.victim.name,
            killer: truth.killer,
            motive: truth.motive,
            method: truth.method,
            trueStory: truth.trueStory,
            timeline: truth.timeline
        }
    })
}
