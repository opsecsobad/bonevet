import { askGeminiForJson } from '../ai/askGeminiForJson.js'
import { makeCaseSystemText, makeCaseUserText, makeFixCaseUserText } from '../prompts/makeCasePrompt.js'
import { checkCase } from './checkCase.js'
import { reviewCase } from './reviewCase.js'
import { logInfo } from '../utils/logger.js'

export async function makeCase() {
    let lastCase = null
    let lastProblems = []
    let goodEnoughCase = null
    let reviewCount = 0

    for (let tryNumber = 1; tryNumber <= 6; tryNumber++) {
        let userText = makeCaseUserText()
        if (lastCase !== null) {
            userText = makeFixCaseUserText(lastCase, lastProblems)
            logInfo('Asking the AI to fix the case, try ' + tryNumber)
        } else {
            logInfo('Making a new case, try ' + tryNumber)
        }

        let truth = null
        try {
            truth = await askGeminiForJson(makeCaseSystemText(), userText)
        } catch (error) {
            if (error instanceof SyntaxError) {
                lastCase = null
                lastProblems = ['the AI did not return valid JSON']
                continue
            }
            throw error
        }

        const problems = checkCase(truth)
        if (problems.length > 0) {
            logInfo('Case had problems: ' + problems.join('; '))
            lastProblems = problems
            if (Array.isArray(truth.suspects) && Array.isArray(truth.locations)) {
                lastCase = truth
            } else {
                lastCase = null
            }
            continue
        }

        goodEnoughCase = truth
        if (reviewCount >= 2) {
            return truth
        }

        reviewCount = reviewCount + 1
        logInfo('Checking the case for plot holes, review ' + reviewCount)
        const plotHoles = await reviewCase(truth)
        if (plotHoles.length === 0) {
            logInfo('No plot holes found')
            return truth
        }

        logInfo('Plot holes found: ' + plotHoles.length)
        lastCase = truth
        lastProblems = plotHoles
    }

    if (goodEnoughCase !== null) {
        logInfo('Using the last case that passed the rules')
        return goodEnoughCase
    }

    throw new Error('Rasti nuk doli i mirë, provo përsëri: ' + lastProblems.join('; '))
}
