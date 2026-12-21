function linkClass(pageName, linkPage) {
    if (pageName === linkPage) {
        return 'case-nav-link case-nav-link-active'
    }
    return 'case-nav-link'
}

export default function CaseNav(props) {
    return (
        <nav className="case-nav">
            <button className={linkClass(props.pageName, 'case')} onClick={props.onCase}>Dosja</button>
            <button className={linkClass(props.pageName, 'notebook')} onClick={props.onNotebook}>Shënimet</button>
            <button className={linkClass(props.pageName, 'accuse')} onClick={props.onAccuse}>Akuzo</button>
        </nav>
    )
}
