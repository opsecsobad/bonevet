export default function ErrorBox(props) {
    if (!props.message) {
        return null
    }
    return <div className="error-box">{props.message}</div>
}
