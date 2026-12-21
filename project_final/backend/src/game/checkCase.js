function isFilledText(value) {
    if (typeof value !== 'string') {
        return false
    }
    if (value.trim() === '') {
        return false
    }
    return true
}

export function checkCase(truth) {
    const problems = []

    const topFields = ['setting', 'briefing', 'killer', 'motive', 'method', 'trueStory']
    for (let i = 0; i < topFields.length; i++) {
        if (!isFilledText(truth[topFields[i]])) {
            problems.push('missing ' + topFields[i])
        }
    }

    if (!truth.victim || !isFilledText(truth.victim.name)) {
        problems.push('missing victim name')
        return problems
    }

    if (!Array.isArray(truth.suspects) || truth.suspects.length !== 4) {
        problems.push('there must be 4 suspects')
        return problems
    }

    if (!Array.isArray(truth.locations) || truth.locations.length !== 4) {
        problems.push('there must be 4 locations')
        return problems
    }

    if (!Array.isArray(truth.timeline) || truth.timeline.length < 8) {
        problems.push('the timeline is too short')
        return problems
    }

    const suspectNames = []
    let killerCount = 0
    let killerName = ''
    for (let i = 0; i < truth.suspects.length; i++) {
        const suspect = truth.suspects[i]
        if (!isFilledText(suspect.name)) {
            problems.push('a suspect has no name')
            continue
        }
        if (suspectNames.includes(suspect.name)) {
            problems.push('two suspects are both called ' + suspect.name)
        }
        suspectNames.push(suspect.name)

        if (suspect.isKiller === true) {
            killerCount = killerCount + 1
            killerName = suspect.name
        }
        if (!isFilledText(suspect.description)) {
            problems.push(suspect.name + ' has no description')
        }
        if (!isFilledText(suspect.persona)) {
            problems.push(suspect.name + ' has no persona')
        }
        if (!isFilledText(suspect.whatTheyReallyDid)) {
            problems.push(suspect.name + ' has no whatTheyReallyDid')
        }
        if (!isFilledText(suspect.coverStory)) {
            problems.push(suspect.name + ' has no cover story')
        }
        if (!Array.isArray(suspect.secrets) || suspect.secrets.length === 0) {
            problems.push(suspect.name + ' has no secrets')
        }
        if (!Array.isArray(suspect.thingsTheyKnow)) {
            problems.push(suspect.name + ' has no thingsTheyKnow list')
        }
    }

    if (killerCount !== 1) {
        problems.push('there must be exactly 1 killer, found ' + killerCount)
    }
    if (killerName !== truth.killer) {
        problems.push('the killer field does not match the suspect marked as killer')
    }
    if (suspectNames.includes(truth.victim.name)) {
        problems.push('the victim is also a suspect')
    }

    const locationNames = []
    let evidenceCount = 0
    for (let i = 0; i < truth.locations.length; i++) {
        const location = truth.locations[i]
        if (!isFilledText(location.name)) {
            problems.push('a location has no name')
            continue
        }
        if (locationNames.includes(location.name)) {
            problems.push('two locations are both called ' + location.name)
        }
        locationNames.push(location.name)

        if (!Array.isArray(location.evidence) || location.evidence.length < 2 || location.evidence.length > 3) {
            problems.push(location.name + ' must have 2 or 3 pieces of evidence')
            continue
        }
        for (let j = 0; j < location.evidence.length; j++) {
            if (!isFilledText(location.evidence[j].description)) {
                problems.push('evidence in ' + location.name + ' has no description')
            }
            evidenceCount = evidenceCount + 1
        }
    }

    if (evidenceCount < 8) {
        problems.push('there is not enough evidence')
    }

    if (!locationNames.includes(truth.victim.placeOfDeath)) {
        problems.push('the place of death is not one of the locations')
    }

    for (let i = 0; i < truth.timeline.length; i++) {
        const entry = truth.timeline[i]
        const isSuspect = suspectNames.includes(entry.person)
        const isVictim = entry.person === truth.victim.name
        if (!isSuspect && !isVictim) {
            problems.push('timeline entry ' + (i + 1) + ' has an unknown person: ' + entry.person)
        }
        if (!locationNames.includes(entry.location)) {
            problems.push('timeline entry ' + (i + 1) + ' has an unknown location: ' + entry.location)
        }
    }

    for (let i = 0; i < truth.timeline.length; i++) {
        const entry = truth.timeline[i]
        const atTimeOfDeath = entry.time === truth.victim.timeOfDeath
        const atPlaceOfDeath = entry.location === truth.victim.placeOfDeath
        const isInnocent = suspectNames.includes(entry.person) && entry.person !== truth.killer
        if (atTimeOfDeath && atPlaceOfDeath && isInnocent) {
            problems.push(entry.person + ' is innocent but is at the place of death at the time of death')
        }
    }

    for (let i = 0; i < suspectNames.length; i++) {
        let foundInTimeline = false
        for (let j = 0; j < truth.timeline.length; j++) {
            if (truth.timeline[j].person === suspectNames[i]) {
                foundInTimeline = true
            }
        }
        if (!foundInTimeline) {
            problems.push(suspectNames[i] + ' is not in the timeline')
        }
    }

    return problems
}
