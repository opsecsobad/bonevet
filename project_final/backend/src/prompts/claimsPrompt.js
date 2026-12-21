export function makeClaimsSystemText() {
    return `You pull factual claims out of what a murder suspect said. You answer with JSON only.
A factual claim is something that could be checked: where someone was, when, what they did, saw, heard, owned, or knew.
Skip opinions, feelings, insults and questions.
Write each claim in Albanian as one short sentence in third person that starts with the suspect's name.
Use this shape: { "claims": ["claim one", "claim two"] }
If there are no factual claims, return { "claims": [] }.`
}

export function makeClaimsUserText(suspectName, detectiveText, answerText) {
    return 'The detective asked: ' + detectiveText + '\n' + suspectName + ' answered: ' + answerText
}
