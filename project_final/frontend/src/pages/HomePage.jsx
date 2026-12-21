import { useState } from 'react'
import { createCase } from '../services/caseService.js'
import ErrorBox from '../component/ErrorBox.jsx'

export default function HomePage(props) {
    const [isLoading, setIsLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    async function handleNewCase() {
        setIsLoading(true)
        setErrorMessage('')
        try {
            const data = await createCase()
            props.onOpenCase(data.caseId)
        } catch (error) {
            setErrorMessage(error.message)
        }
        setIsLoading(false)
    }

    function handleContinue() {
        props.onOpenCase(props.savedCaseId)
    }

    return (
        <div className="home">
            <h1>Dikush ka vdekur sonte.</h1>
            <p className="home-text">
                Katër njerëz ishin aty. Kontrollo vendet, merri në pyetje dhe kap atë që gënjen.
            </p>

            <div className="home-buttons">
                <button className="button button-big" onClick={handleNewCase} disabled={isLoading}>
                    {isLoading ? 'Po shkruhet rasti...' : 'Rast i ri'}
                </button>

                {props.savedCaseId && !isLoading && (
                    <button className="button button-plain button-big" onClick={handleContinue}>
                        Vazhdo rastin #{props.savedCaseId}
                    </button>
                )}
            </div>

            {isLoading && <p className="muted">Kjo zgjat 1 deri në 3 minuta.</p>}
            <ErrorBox message={errorMessage} />
        </div>
    )
}
