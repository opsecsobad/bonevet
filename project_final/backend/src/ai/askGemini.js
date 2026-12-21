import { config } from '../config/config.js'
import { logInfo } from '../utils/logger.js'

function waitSeconds(seconds) {
    return new Promise(function (resolve) {
        setTimeout(resolve, seconds * 1000)
    })
}

export async function askGemini(systemText, userText, wantJson) {
    if (!config.geminiApiKey) {
        throw new Error('Mungon GEMINI_API_KEY në backend/.env')
    }

    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + config.geminiModel + ':generateContent'

    const requestBody = {
        systemInstruction: {
            parts: [{ text: systemText }]
        },
        contents: [
            {
                role: 'user',
                parts: [{ text: userText }]
            }
        ],
        generationConfig: {
            temperature: 1
        }
    }

    if (wantJson) {
        requestBody.generationConfig.responseMimeType = 'application/json'
    }

    let response = null
    let data = null
    for (let tryNumber = 1; tryNumber <= 5; tryNumber++) {
        response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': config.geminiApiKey
            },
            body: JSON.stringify(requestBody)
        })
        data = await response.json()

        const googleIsBusy = response.status === 503 || response.status === 429 || response.status === 500
        if (!googleIsBusy || tryNumber === 5) {
            break
        }
        logInfo('Gemini is busy (status ' + response.status + '), trying again in ' + (tryNumber * 4) + ' seconds')
        await waitSeconds(tryNumber * 4)
    }

    if (!response.ok) {
        if (response.status === 503 || response.status === 429) {
            throw new Error('Google është shumë i zënë tani. Provo sërish pas një minute.')
        }
        let errorMessage = 'Gemini dështoi me status ' + response.status
        if (data.error && data.error.message) {
            errorMessage = errorMessage + ': ' + data.error.message
        }
        throw new Error(errorMessage)
    }

    if (!data.candidates || data.candidates.length === 0) {
        throw new Error('Gemini nuk ktheu përgjigje.')
    }

    const parts = data.candidates[0].content.parts
    let answerText = ''
    for (let i = 0; i < parts.length; i++) {
        if (parts[i].text && !parts[i].thought) {
            answerText = answerText + parts[i].text
        }
    }

    return answerText.trim()
}
