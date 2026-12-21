import { askGemini } from './askGemini.js'

export async function askGeminiForJson(systemText, userText) {
    const answerText = await askGemini(systemText, userText, true)

    let cleanText = answerText
    if (cleanText.startsWith('```')) {
        const firstNewLine = cleanText.indexOf('\n')
        const lastFence = cleanText.lastIndexOf('```')
        cleanText = cleanText.substring(firstNewLine + 1, lastFence)
    }

    return JSON.parse(cleanText)
}
