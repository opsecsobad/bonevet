export function makeConfrontSystemText() {
    return `You are a strict judge in a detective game. You decide if a piece of evidence really contradicts something a suspect said. You answer with JSON only.
Say true only if the evidence and the claim cannot both be true, or the evidence makes the claim very hard to believe.
Say false if the evidence is unrelated, only loosely related, or could easily fit with the claim.
Write the reason in Albanian.
Use this shape: { "contradicts": true, "reason": "one short sentence" }`
}

export function makeConfrontUserText(evidenceText, claimText) {
    return 'Evidence: ' + evidenceText + '\nClaim: ' + claimText
}
