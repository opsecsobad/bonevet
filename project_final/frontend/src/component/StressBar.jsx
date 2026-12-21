export default function StressBar(props) {
    let barColor = '#7fa08a'
    if (props.stressLevel >= 50) {
        barColor = '#cdb57a'
    }
    if (props.stressLevel >= 75) {
        barColor = '#c4483f'
    }

    return (
        <div className="stress">
            <div className="stress-label">Stresi: {props.stressLevel} nga 100</div>
            <div className="stress-track">
                <div className="stress-fill" style={{ width: props.stressLevel + '%', background: barColor }}></div>
            </div>
        </div>
    )
}
