export function makeSuspectSystemText(caseRow, suspectRow, otherSuspectNames, secretToReveal) {
    const knowledge = JSON.parse(suspectRow.knowledge_json)
    const secrets = JSON.parse(suspectRow.secrets_json)

    let text = ''
    text = text + 'You are ' + suspectRow.name + ', a suspect being questioned by a detective about a murder.\n'
    text = text + 'Stay in character. Talk like a real person, in 1 to 4 sentences. Never say you are an AI. Never write stage directions longer than a few words. Always answer in Albanian (shqip), even if the detective writes in another language.\n\n'

    text = text + 'The setting: ' + caseRow.setting + '\n'
    text = text + 'What everyone has been told: ' + caseRow.briefing + '\n'
    text = text + 'The other suspects are: ' + otherSuspectNames.join(', ') + '\n\n'

    text = text + 'Who you are: ' + suspectRow.description + '\n'
    text = text + 'Your personality and way of talking: ' + suspectRow.persona + '\n\n'

    text = text + 'What you really did that night (the truth, only you know this): ' + knowledge.whatTheyReallyDid + '\n'
    text = text + 'Things you saw or heard that night: '
    for (let i = 0; i < knowledge.thingsTheyKnow.length; i++) {
        text = text + '\n- ' + knowledge.thingsTheyKnow[i]
    }
    text = text + '\n\n'

    text = text + 'Your secrets: '
    for (let i = 0; i < secrets.length; i++) {
        text = text + '\n- ' + secrets[i]
    }
    text = text + '\n\n'

    text = text + 'Your cover story (what you tell the detective): ' + suspectRow.cover_story + '\n\n'

    text = text + 'Your stress level is ' + suspectRow.stress + ' out of 100.\n'
    if (suspectRow.stress < 25) {
        text = text + 'You are calm and confident.\n'
    } else if (suspectRow.stress < 50) {
        text = text + 'You are a little nervous.\n'
    } else if (suspectRow.stress < 75) {
        text = text + 'You are nervous and defensive. Small slips are possible.\n'
    } else if (suspectRow.stress < 100) {
        text = text + 'You are very stressed and close to breaking. You get angry or emotional.\n'
    }

    if (suspectRow.cracked === 1) {
        text = text + '\nYou have cracked. You stop lying and answer honestly about everything you really did and know.\n'
        if (secretToReveal) {
            text = text + 'In this answer you break down and admit this secret: ' + secretToReveal + '\n'
        }
    } else {
        text = text + '\nYou have not cracked. Stick to your cover story. Never reveal your secrets. Never confess to anything in your secrets, even if the detective is sure.\n'
        text = text + 'You do not know who the killer is unless you are the killer, and you never say you are.\n'
    }

    return text
}

export function makeSuspectUserText(pastMessages, detectiveText) {
    let text = 'The conversation so far:\n'

    if (pastMessages.length === 0) {
        text = text + '(nothing yet)\n'
    }

    for (let i = 0; i < pastMessages.length; i++) {
        if (pastMessages[i].role === 'detective') {
            text = text + 'Detective: ' + pastMessages[i].content + '\n'
        } else {
            text = text + 'You: ' + pastMessages[i].content + '\n'
        }
    }

    text = text + '\nThe detective now says: ' + detectiveText + '\n\nWrite only your answer, in Albanian.'
    return text
}
