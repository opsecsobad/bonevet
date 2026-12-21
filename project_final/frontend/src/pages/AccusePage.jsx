import { useState, useEffect } from 'react'
import { getCase, accuseSuspect } from '../services/caseService.js'
import ErrorBox from '../component/ErrorBox.jsx'

export default function AccusePage(props) {
    const [suspects, setSuspects] = useState([])
    const [caseIsOpen, setCaseIsOpen] = useState(true)
    const [chosenSuspectId, setChosenSuspectId] = useState('')
    const [motiveText, setMotiveText] = useState('')
    const [methodText, setMethodText] = useState('')
    const [isWaiting, setIsWaiting] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    async function loadSuspects() {
        try {
            const data = await getCase(props.caseId)
            setSuspects(data.suspects)
            setCaseIsOpen(data.status === 'open')
        } catch (error) {
            setErrorMessage(error.message)
        }
    }

    useEffect(function () {
        loadSuspects()
    }, [props.caseId])

    async function handleAccuse(event) {
        event.preventDefault()
        if (chosenSuspectId === '') {
            setErrorMessage('Zgjidh një të dyshuar.')
            return
        }
        if (motiveText.trim() === '' || methodText.trim() === '') {
            setErrorMessage('Shkruaj motivin dhe mënyrën.')
            return
        }
        setIsWaiting(true)
        setErrorMessage('')
        try {
            const result = await accuseSuspect(props.caseId, Number(chosenSuspectId), motiveText, methodText)
            props.onResult(result)
        } catch (error) {
            setErrorMessage(error.message)
            setIsWaiting(false)
        }
    }

    if (!caseIsOpen) {
        return (
            <div className="accuse">
                <h1>Akuza</h1>
                <p className="muted">Akuzën për këtë rast e ke bërë tashmë.</p>
            </div>
        )
    }

    return (
        <div className="accuse">
            <h1>Akuza</h1>
            <p className="muted">Ke vetëm një mundësi. Duhet të kesh të saktë personin, motivin dhe mënyrën.</p>

            <form className="paper accuse-form" onSubmit={handleAccuse}>
                <label>
                    Kush e vrau?
                    <select
                        className="text-input"
                        value={chosenSuspectId}
                        onChange={function (event) { setChosenSuspectId(event.target.value) }}
                    >
                        <option value="">Zgjidh të dyshuarin</option>
                        {suspects.map(function (suspect) {
                            return <option key={suspect.id} value={suspect.id}>{suspect.name}</option>
                        })}
                    </select>
                </label>

                <label>
                    Pse e bëri?
                    <textarea
                        className="text-input"
                        rows="3"
                        value={motiveText}
                        onChange={function (event) { setMotiveText(event.target.value) }}
                    />
                </label>

                <label>
                    Si e bëri?
                    <textarea
                        className="text-input"
                        rows="3"
                        value={methodText}
                        onChange={function (event) { setMethodText(event.target.value) }}
                    />
                </label>

                <button className="button button-big" type="submit" disabled={isWaiting}>
                    {isWaiting ? 'Po kontrollohet...' : 'Akuzo'}
                </button>
            </form>

            <ErrorBox message={errorMessage} />
        </div>
    )
}
