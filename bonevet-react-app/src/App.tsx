import { Header } from './component/Header.tsx'
import { StudentCard } from './component/StudentCard.tsx'
import { Counter } from './component/Counter.tsx'
import { Footer } from './component/Footer.tsx'
import { Todo } from './component/Todo.tsx'

function App() {
  return (

    <div className='min-h-screen bg-gray-50 flex flex-col justify-between font-sans'>

      <Header title='Sesioni 10 & 11: React Component, properties and state'
      subtitle="Mesimi praktik i ndertimit te webfaqes"></Header>

      <main className='text-xl font-bold text-gray-800 mb-4'>
        <section>
          <h2 className='text-xl font-bold text-gray-800 mb-4'>
            Section A: Componets and properties</h2>

            <div className='grid grid-col-1 md:grid-cols-2 gap-4'>
              <StudentCard name='Ali' course='Bonevet' city='Skenderaj' avatarBg='bg-red-100'>
              </StudentCard>

            </div>
          
          <section>
            <h2 className='text-xl '></h2>
          </section>
        </section>
      </main>

      <Counter></Counter>
      <Todo></Todo>
      <Footer></Footer>
    </div>
  )
}

export default App
