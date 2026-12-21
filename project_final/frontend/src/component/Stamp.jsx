export default function Stamp(props) {
    let stampClass = 'stamp'
    if (props.big) {
        stampClass = 'stamp stamp-big'
    }
    return <span className={stampClass}>{props.text}</span>
}
