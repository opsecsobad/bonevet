export function makeCaseSystemText() {
    return `You write fair, solvable murder mysteries for a detective game. You answer with JSON only.
Write every text value in Albanian (shqip), with correct ë and ç. Keep the JSON keys in English. Use Albanian names for people unless the setting needs otherwise. Write clock times in 24-hour format like 22:15.

Use exactly this JSON shape:
{
  "setting": "where and when the story happens, one or two sentences",
  "victim": {
    "name": "full name",
    "description": "who they were",
    "timeOfDeath": "a clock time like 22:15",
    "placeOfDeath": "the exact name of one of the 4 locations"
  },
  "briefing": "what the police tell the detective at the start, 4 to 6 sentences",
  "killer": "the exact name of the killer, copied from the suspects list",
  "motive": "why the killer did it, one or two sentences",
  "method": "how the killer did it, one or two sentences",
  "trueStory": "the full true story of the night from start to finish, one paragraph",
  "timeline": [
    { "time": "20:00", "person": "exact name of a suspect or the victim", "location": "exact name of one of the 4 locations", "action": "what they really did" }
  ],
  "suspects": [
    {
      "name": "full name",
      "description": "short public description the detective can see",
      "persona": "personality and way of talking",
      "isKiller": false,
      "whatTheyReallyDid": "where they really were and what they really did all night, with times",
      "coverStory": "what they will tell the detective about their night",
      "secrets": ["their biggest secret first", "a smaller secret"],
      "thingsTheyKnow": ["things they saw or heard that night, with times"]
    }
  ],
  "locations": [
    {
      "name": "short name",
      "description": "what the place looks like",
      "evidence": [
        { "description": "what the detective sees when they find it", "whatItProves": "what this evidence really shows" }
      ]
    }
  ]
}

Rules you must follow:
1. Exactly 4 suspects and exactly 4 locations. All names are different.
2. Exactly one suspect has "isKiller": true, and "killer" is that suspect's exact name.
3. The briefing must not say who the killer is and must not give away the method or motive. It names the victim, the setting, the time of death, the place the body was found, and the 4 suspects.
4. The timeline has 12 to 20 entries in time order. It covers every suspect and the victim. Every person and location in the timeline uses exact names from this JSON. Only the 4 locations exist in this story. Nobody goes anywhere else. If someone is outside or in a hallway, that place must be one of the 4 locations.
5. Nobody is in two places at the same time. The killer is in the place of death at the time of death. Each innocent suspect is somewhere else at the time of death, and the timeline shows where.
6. The killer's cover story is a lie that hides the murder. The killer's first secret is the murder itself, written as a confession with the motive.
7. Every innocent suspect also lies about something in their cover story to hide their own first secret, which is NOT the murder. These lies make them look guilty for a while.
8. Innocent suspects do not know who the killer is. Their thingsTheyKnow can include real clues, but none of them saw the murder.
9. Each location has 2 or 3 pieces of evidence. In total there are 10 or 11 pieces of evidence.
10. At least 3 pieces of evidence clearly contradict the killer's cover story. Every innocent suspect's cover story is contradicted by at least 1 piece of evidence.
11. The motive and method can be worked out from the evidence and from what suspects know. Do not rely on anything the detective cannot find.
12. whatTheyReallyDid for every suspect must match the timeline exactly.
13. Evidence descriptions only say what the detective sees. They do not explain what the evidence proves.
14. Make the story fresh. Avoid the cliche of a mansion dinner party unless you give it a twist.`
}

export function makeCaseUserText() {
    const ideas = [
        'a stone kulla tower house in the Albanian Alps during a snowstorm',
        'a mountain guesthouse in Valbona cut off by snow',
        'a fishing boat off the coast of Vlora at night',
        'a theatre in Tirana on opening night',
        'a vineyard in Përmet during the harvest',
        'a seaside hotel in Sarandë on the last night of the season',
        'a museum in Berat after closing time',
        'a byrek bakery in Shkodër before dawn',
        'a radio station in Korçë during a live show',
        'a village wedding near Gjirokastër',
        'a night ferry from Durrës to Bari',
        'a state factory in Elbasan in 1985'
    ]
    const randomNumber = Math.floor(Math.random() * ideas.length)
    const idea = ideas[randomNumber]

    return 'Write a new murder mystery. Use this setting idea: ' + idea + '. Write it in Albanian. Return only the JSON.'
}

export function makeFixCaseUserText(oldCase, problems) {
    let text = 'Here is a murder mystery you wrote:\n'
    text = text + JSON.stringify(oldCase) + '\n\n'
    text = text + 'It breaks the rules in these ways:\n'
    for (let i = 0; i < problems.length; i++) {
        text = text + '- ' + problems[i] + '\n'
    }
    text = text + '\nFix every problem. Keep the rest of the story the same and make sure the fixes do not create new plot holes. Keep all text in Albanian. Return the whole fixed JSON.'
    return text
}
