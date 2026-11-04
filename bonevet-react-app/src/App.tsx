import { Header } from './component/Header'
import { StudentCard } from './component/StudentCard'
import { Counter } from './component/Counter'
import { Footer } from './component/Footer'
import { Todo } from './component/Todo'

function App() {
  return (
    <>
      <Header title="Bonevet React" subtitle="SoftwareDEV" />
      <main className="max-w-4xl mx-auto px-4 space-y-6">
        <StudentCard name="Ali" course="React" city="Prishtina" />
        <Counter />
        <Todo />
      </main>
      <Footer />
    </>
  )
}

export default App
