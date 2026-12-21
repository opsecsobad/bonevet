export default function ChatLine(props) {
    let lineClass = 'line line-suspect'
    let speakerName = props.suspectName
    if (props.role === 'detective') {
        lineClass = 'line line-detective'
        speakerName = 'Ti'
    }

    return (
        <div className={lineClass}>
            <div className="line-speaker">{speakerName}</div>
            <div>{props.content}</div>
        </div>
    )
}
