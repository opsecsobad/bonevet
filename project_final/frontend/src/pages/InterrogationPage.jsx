import { useState, useEffect } from 'react'
import { getCase, getNotebook, askSuspect, confrontSuspect } from '../services/caseService.js'
import StressBar from '../component/StressBar.jsx'
import Stamp from '../component/Stamp.jsx'
import ChatLine from '../component/ChatLine.jsx'
import ErrorBox from '../component/ErrorBox.jsx'

export default function InterrogationPage(props) {
    const [caseData, setCaseData] = useState(null)
    const [suspectClaims, setSuspectClaims] = useState([])
    const [questionText, setQuestionText] = useState('')
    const [isWaiting, setIsWaiting] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const [chosenEvidenceId, setChosenEvidenceId] = useState(null)
    const [chosenClaimId, setChosenClaimId] = useState(null)
    const [confrontMessage, setConfrontMessage] = useState('')
    const [confrontHit, setConfrontHit] = useState(false)

    async function loadEverything() {
        try {
            const data = await getCase(props.caseId)
            setCaseData(data)
            const notebookData = await getNotebook(props.caseId)
            for (let i = 0; i < notebookData.notebook.length; i++) {
                if (notebookData.notebook[i].suspectId === props.suspectId) {
                    setSuspectClaims(notebookData.notebook[i].claims)
                }
            }
        } catch (error) {
            setErrorMessage(error.message)
        }
    }

    useEffect(function () {
        loadEverything()
    }, [props.caseId, props.suspectId])

    async function handleAsk(event) {
        event.preventDefault()
        if (questionText.trim() === '') {
            return
        }
        setIsWaiting(true)
        setErrorMessage('')
        try {
            await askSuspect(props.caseId, props.suspectId, questionText)
            setQuestionText('')
            await loadEverything()
        } catch (error) {
            setErrorMessage(error.message)
        }
        setIsWaiting(false)
    }

    async function handleConfront() {
        if (chosenEvidenceId === null || chosenClaimId === null) {
            setErrorMessage('Zgjidh një provë dhe një deklaratë.')
            return
        }
        setIsWaiting(true)
        setErrorMessage('')
        setConfrontMessage('')
        try {
            const result = await confrontSuspect(props.caseId, props.suspectId, chosenEvidenceId, chosenClaimId)
            let message = ''
            if (result.contradicts) {
                message = 'E kape në gënjeshtër. ' + result.reason
            } else {
                message = 'Kjo nuk provon që gënjen. ' + result.reason
            }
            if (result.cracked) {
                message = message + ' Nuk mban më. Tani do të flasë.'
            }
            setConfrontHit(result.contradicts)
            setConfrontMessage(message)
            setChosenEvidenceId(null)
            setChosenClaimId(null)
            await loadEverything()
        } catch (error) {
            setErrorMessage(error.message)
        }
        setIsWaiting(false)
    }

    if (!caseData) {
        return (
            <div>
                <p className="muted">Po e sjellim në dhomë...</p>
                <ErrorBox message={errorMessage} />
            </div>
        )
    }

    let suspect = null
    for (let i = 0; i < caseData.suspects.length; i++) {
        if (caseData.suspects[i].id === props.suspectId) {
            suspect = caseData.suspects[i]
        }
    }
    if (!suspect) {
        return <p className="error-box">I dyshuari nuk u gjet.</p>
    }

    const suspectMessages = []
    for (let i = 0; i < caseData.messages.length; i++) {
        if (caseData.messages[i].suspectId === props.suspectId) {
            suspectMessages.push(caseData.messages[i])
        }
    }

    const caseIsOpen = caseData.status === 'open'

    let confrontResultClass = 'confront-result'
    if (confrontHit) {
        confrontResultClass = 'confront-result confront-result-hit'
    }

    return (
        <div>
            <div className="interrogation-head">
                <div>
                    <h1>
                        {suspect.name}
                        {suspect.cracked && <Stamp text="U THYE" />}
                    </h1>
                    <p className="muted">{suspect.description}</p>
                </div>
                <StressBar stressLevel={suspect.stress} />
            </div>

            <div className="interrogation">
                <section className="paper chat">
                    <div className="chat-messages">
                        {suspectMessages.length === 0 && (
                            <p className="muted">Është ulur dhe po pret. Bëj pyetjen e parë.</p>
                        )}
                        {suspectMessages.map(function (message) {
                            return <ChatLine key={message.id} role={message.role} content={message.content} suspectName={suspect.name} />
                        })}
                        {isWaiting && <p className="muted">{suspect.name} po mendohet...</p>}
                    </div>
                    {caseIsOpen && (
                        <form className="chat-form" onSubmit={handleAsk}>
                            <input
                                className="text-input"
                                value={questionText}
                                onChange={function (event) { setQuestionText(event.target.value) }}
                                placeholder="Ku ishe në orën 22:00?"
                                disabled={isWaiting}
                            />
                            <button className="button" type="submit" disabled={isWaiting}>Pyet</button>
                        </form>
                    )}
                </section>

                <section className="confront">
                    <h2>Përballe me një provë</h2>
                    {suspect.cracked && (
                        <p className="muted">{suspect.name} u thye. Vazhdo me pyetje, tani thotë të vërtetën.</p>
                    )}
                    {!suspect.cracked && caseIsOpen && (
                        <div>
                            <p className="muted">Nëse prova e rrëzon deklaratën, stresi rritet me 25. Në 100 thyhet.</p>

                            <h3>Prova</h3>
                            {caseData.foundEvidence.length === 0 && <p className="muted">Nuk ke gjetur ende prova. Kontrollo vendet te Dosja.</p>}
                            {caseData.foundEvidence.map(function (evidence) {
                                return (
                                    <label className="pick" key={evidence.id}>
                                        <input
                                            type="radio"
                                            name="evidence"
                                            checked={chosenEvidenceId === evidence.id}
                                            onChange={function () { setChosenEvidenceId(evidence.id) }}
                                        />
                                        <span>{evidence.description}</span>
                                    </label>
                                )
                            })}

                            <h3>Çfarë ka thënë</h3>
                            {suspectClaims.length === 0 && <p className="muted">Ende nuk ka thënë asgjë që mund të kontrollohet. Bëj pyetje.</p>}
                            {suspectClaims.map(function (claim) {
                                return (
                                    <label className="pick" key={claim.id}>
                                        <input
                                            type="radio"
                                            name="claim"
                                            checked={chosenClaimId === claim.id}
                                            onChange={function () { setChosenClaimId(claim.id) }}
                                        />
                                        <span>{claim.claimText}</span>
                                    </label>
                                )
                            })}

                            <button className="button" onClick={handleConfront} disabled={isWaiting}>Përballe</button>
                        </div>
                    )}
                    {confrontMessage && <p className={confrontResultClass}>{confrontMessage}</p>}
                    <ErrorBox message={errorMessage} />
                </section>
            </div>
        </div>
    )
}
