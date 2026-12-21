import { useState } from 'react'
import HomePage from './pages/HomePage.jsx'
import CasePage from './pages/CasePage.jsx'
import InterrogationPage from './pages/InterrogationPage.jsx'
import NotebookPage from './pages/NotebookPage.jsx'
import AccusePage from './pages/AccusePage.jsx'
import ResultPage from './pages/ResultPage.jsx'
import CaseNav from './component/CaseNav.jsx'

function App() {
  const [pageName, setPageName] = useState('home')
  const [caseId, setCaseId] = useState(localStorage.getItem('caseId'))
  const [suspectId, setSuspectId] = useState(null)
  const [accuseResult, setAccuseResult] = useState(null)

  function openCase(newCaseId) {
    localStorage.setItem('caseId', newCaseId)
    setCaseId(newCaseId)
    setPageName('case')
  }

  function openInterrogation(newSuspectId) {
    setSuspectId(newSuspectId)
    setPageName('interrogation')
  }

  function showResult(result) {
    localStorage.removeItem('caseId')
    setAccuseResult(result)
    setPageName('result')
  }

  function goHome() {
    setCaseId(localStorage.getItem('caseId'))
    setPageName('home')
  }

  function goToCase() {
    setPageName('case')
  }

  function goToNotebook() {
    setPageName('notebook')
  }

  function goToAccuse() {
    setPageName('accuse')
  }

  let page = null
  if (pageName === 'home') {
    page = <HomePage savedCaseId={caseId} onOpenCase={openCase} />
  } else if (pageName === 'case') {
    page = <CasePage caseId={caseId} onInterrogate={openInterrogation} onHome={goHome} />
  } else if (pageName === 'interrogation') {
    page = <InterrogationPage caseId={caseId} suspectId={suspectId} />
  } else if (pageName === 'notebook') {
    page = <NotebookPage caseId={caseId} />
  } else if (pageName === 'accuse') {
    page = <AccusePage caseId={caseId} onResult={showResult} />
  } else if (pageName === 'result') {
    page = <ResultPage result={accuseResult} onHome={goHome} />
  }

  let showCaseNav = false
  if (pageName === 'case' || pageName === 'interrogation' || pageName === 'notebook' || pageName === 'accuse') {
    showCaseNav = true
  }

  return (
    <div>
      <header className="top-bar">
        <button className="site-name" onClick={goHome}>Dhoma e marrjes në pyetje</button>
        {showCaseNav && (
          <CaseNav pageName={pageName} onCase={goToCase} onNotebook={goToNotebook} onAccuse={goToAccuse} />
        )}
      </header>
      <main>{page}</main>
    </div>
  )
}

export default App
