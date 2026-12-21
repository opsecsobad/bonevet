import { useState, useEffect } from 'react'
import { getNotebook } from '../services/caseService.js'
import ErrorBox from '../component/ErrorBox.jsx'

export default function NotebookPage(props) {
    const [notebook, setNotebook] = useState(null)
    const [errorMessage, setErrorMessage] = useState('')

    async function loadNotebook() {
        try {
            const data = await getNotebook(props.caseId)
            setNotebook(data.notebook)
        } catch (error) {
            setErrorMessage(error.message)
        }
    }

    useEffect(function () {
        loadNotebook()
    }, [props.caseId])

    return (
        <div>
            <h1 className="section-title">Shënimet</h1>
            <p className="muted">Gjithçka që kanë thënë të dyshuarit, sipas personit.</p>
            <ErrorBox message={errorMessage} />
            {!notebook && !errorMessage && <p className="muted">Po hapen shënimet...</p>}
            {notebook && notebook.map(function (entry) {
                return (
                    <section className="paper notebook-suspect" key={entry.suspectId}>
                        <h2>{entry.suspectName}</h2>
                        {entry.claims.length === 0 && <p className="muted">Nuk ka thënë asgjë ende.</p>}
                        <ul className="plain-list">
                            {entry.claims.map(function (claim) {
                                return <li key={claim.id}>{claim.claimText}</li>
                            })}
                        </ul>
                    </section>
                )
            })}
        </div>
    )
}
