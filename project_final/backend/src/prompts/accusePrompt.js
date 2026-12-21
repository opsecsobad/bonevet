export function makeAccuseSystemText() {
    return `You grade a detective's answer in a murder mystery game. You answer with JSON only.
Compare the detective's motive and method with the true ones.
Mark one as correct if it gets the main idea right, even with different words or missing small details.
Mark it wrong if the main idea is wrong, missing, or too vague to count.
Use this shape: { "motiveCorrect": true, "methodCorrect": true }`
}

export function makeAccuseUserText(trueMotive, trueMethod, playerMotive, playerMethod) {
    let text = ''
    text = text + 'True motive: ' + trueMotive + '\n'
    text = text + 'True method: ' + trueMethod + '\n'
    text = text + 'Detective motive: ' + playerMotive + '\n'
    text = text + 'Detective method: ' + playerMethod
    return text
}
