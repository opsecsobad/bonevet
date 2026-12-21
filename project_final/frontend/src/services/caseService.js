const BASE_URL = '/api'

async function readAnswer(response) {
    const data = await response.json()
    if (!response.ok) {
        throw new Error(data.error)
    }
    return data
}

export async function createCase() {
    const response = await fetch(BASE_URL + '/cases', { method: 'POST' })
    return await readAnswer(response)
}

export async function getCase(caseId) {
    const response = await fetch(BASE_URL + '/cases/' + caseId)
    return await readAnswer(response)
}

export async function searchLocation(caseId, locationId) {
    const response = await fetch(BASE_URL + '/cases/' + caseId + '/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locationId: locationId })
    })
    return await readAnswer(response)
}

export async function askSuspect(caseId, suspectId, question) {
    const response = await fetch(BASE_URL + '/cases/' + caseId + '/suspects/' + suspectId + '/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: question })
    })
    return await readAnswer(response)
}

export async function confrontSuspect(caseId, suspectId, evidenceId, claimId) {
    const response = await fetch(BASE_URL + '/cases/' + caseId + '/suspects/' + suspectId + '/confront', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ evidenceId: evidenceId, claimId: claimId })
    })
    return await readAnswer(response)
}

export async function getNotebook(caseId) {
    const response = await fetch(BASE_URL + '/cases/' + caseId + '/notebook')
    return await readAnswer(response)
}

export async function accuseSuspect(caseId, suspectId, motive, method) {
    const response = await fetch(BASE_URL + '/cases/' + caseId + '/accuse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ suspectId: suspectId, motive: motive, method: method })
    })
    return await readAnswer(response)
}
