import { useState, useEffect } from 'react'
import { getCase, searchLocation } from '../services/caseService.js'
import StressBar from '../component/StressBar.jsx'
import Stamp from '../component/Stamp.jsx'
import ErrorBox from '../component/ErrorBox.jsx'

export default function CasePage(props) {
    const [caseData, setCaseData] = useState(null)
    const [errorMessage, setErrorMessage] = useState('')
    const [searchingLocationId, setSearchingLocationId] = useState(null)
    const [lastSearch, setLastSearch] = useState(null)

    async function loadCase() {
        try {
            const data = await getCase(props.caseId)
            setCaseData(data)
        } catch (error) {
            setErrorMessage(error.message)
        }
    }

    useEffect(function () {
        loadCase()
    }, [props.caseId])

    async function handleSearch(locationId) {
        setSearchingLocationId(locationId)
        setErrorMessage('')
        try {
            const data = await searchLocation(props.caseId, locationId)
            setLastSearch(data)
            await loadCase()
        } catch (error) {
            setErrorMessage(error.message)
        }
        setSearchingLocationId(null)
    }

    if (!caseData) {
        return (
            <div>
                <p className="muted">Po hapet dosja...</p>
                <ErrorBox message={errorMessage} />
            </div>
        )
    }

    return (
        <div>
            <section className="paper briefing">
                <h1>Rasti #{caseData.id}</h1>
                <p className="muted">{caseData.setting}</p>
                <p className="briefing-text">{caseData.briefing}</p>
                {caseData.status !== 'open' && <Stamp text="RAST I MBYLLUR" />}
            </section>

            <section className="section">
                <h2 className="section-title">Të dyshuarit</h2>
                {caseData.suspects.map(function (suspect) {
                    return (
                        <div className="suspect-row" key={suspect.id}>
                            <div>
                                <h3 className="suspect-name">
                                    {suspect.name}
                                    {suspect.cracked && <Stamp text="U THYE" />}
                                </h3>
                                <p className="suspect-description">{suspect.description}</p>
                            </div>
                            <StressBar stressLevel={suspect.stress} />
                            <button className="button" onClick={function () { props.onInterrogate(suspect.id) }}>
                                Merre në pyetje
                            </button>
                        </div>
                    )
                })}
            </section>

            <div className="two-columns">
                <section className="section">
                    <h2 className="section-title">Vendet</h2>
                    {caseData.locations.map(function (location) {
                        let buttonText = 'Kontrollo'
                        if (location.searched) {
                            buttonText = 'U kontrollua'
                        }
                        if (searchingLocationId === location.id) {
                            buttonText = 'Po kontrollohet...'
                        }
                        return (
                            <div className="place-row" key={location.id}>
                                <span>{location.name}</span>
                                <button
                                    className="button button-plain"
                                    onClick={function () { handleSearch(location.id) }}
                                    disabled={location.searched || searchingLocationId !== null}
                                >
                                    {buttonText}
                                </button>
                            </div>
                        )
                    })}
                    {lastSearch && (
                        <p className="search-note">
                            {lastSearch.locationName}: {lastSearch.locationDescription}
                        </p>
                    )}
                    <ErrorBox message={errorMessage} />
                </section>

                <section className="section">
                    <h2 className="section-title">Provat që ke gjetur</h2>
                    {caseData.foundEvidence.length === 0 && (
                        <p className="muted">Ende asgjë. Kontrollo një vend për të gjetur prova.</p>
                    )}
                    <ul className="plain-list">
                        {caseData.foundEvidence.map(function (evidence) {
                            return (
                                <li key={evidence.id}>
                                    {evidence.description}
                                    <span className="found-in">Gjetur në: {evidence.locationName}</span>
                                </li>
                            )
                        })}
                    </ul>
                </section>
            </div>
        </div>
    )
}
