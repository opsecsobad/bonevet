import Stamp from '../component/Stamp.jsx'

function rightOrWrong(isRight) {
    if (isRight) {
        return 'e saktë'
    }
    return 'gabim'
}

export default function ResultPage(props) {
    const result = props.result

    let stampText = 'GABIM'
    let titleText = 'Nuk e zgjidhe dot.'
    if (result.correct) {
        stampText = 'ZGJIDHUR'
        titleText = 'E zgjidhe rastin.'
    }

    return (
        <div className="result">
            <div className="result-top">
                <Stamp text={stampText} big={true} />
                <div className="result-score">
                    <h1>{titleText}</h1>
                    <p>Akuzove {result.accusedName}: {rightOrWrong(result.suspectRight)}.</p>
                    <p>Motivi: {rightOrWrong(result.motiveRight)}. Mënyra: {rightOrWrong(result.methodRight)}.</p>
                </div>
            </div>

            <section className="paper">
                <h2>Çfarë ndodhi në të vërtetë</h2>
                <p><strong>Vrasësi:</strong> {result.truth.killer}</p>
                <p><strong>Motivi:</strong> {result.truth.motive}</p>
                <p><strong>Mënyra:</strong> {result.truth.method}</p>
                <p className="true-story">{result.truth.trueStory}</p>
            </section>

            <section className="paper">
                <h2>Nata, orë pas ore</h2>
                <ul className="plain-list">
                    {result.truth.timeline.map(function (entry, index) {
                        return (
                            <li key={index}>
                                <span className="timeline-time">{entry.time}</span>
                                <strong>{entry.person}</strong>, {entry.location}: {entry.action}
                            </li>
                        )
                    })}
                </ul>
            </section>

            <button className="button button-big" onClick={props.onHome}>Rast i ri</button>
        </div>
    )
}
