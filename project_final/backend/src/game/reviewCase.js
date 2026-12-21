import { askGeminiForJson } from '../ai/askGeminiForJson.js'
import { makeReviewCaseSystemText, makeReviewCaseUserText } from '../prompts/reviewCasePrompt.js'
import { logError } from '../utils/logger.js'

export async function reviewCase(truth) {
    let result = null
    try {
        result = await askGeminiForJson(makeReviewCaseSystemText(), makeReviewCaseUserText(truth))
    } catch (error) {
        logError('Could not review the case: ' + error.message)
        return []
    }

    if (!result || !Array.isArray(result.plotHoles)) {
        return []
    }

    const plotHoles = []
    for (let i = 0; i < result.plotHoles.length; i++) {
        if (typeof result.plotHoles[i] === 'string' && result.plotHoles[i].trim() !== '') {
            plotHoles.push(result.plotHoles[i].trim())
        }
    }
    return plotHoles
}
