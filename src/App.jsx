import './App.css'
import { Faq } from './components/Faq'

function App() {


  return (
    <div className='min-h-screen bg-gradient-to-br from bg-indigo-50 to-purple-100 flex justify-center items-center'>
      <div className='max-w-3xl bg-white shadow-xl rounded-3xl p-8'>
        <h1 className='text-2xl font-bold text-center text-indigo-800 mb-6'>Questions and Answers about login</h1>
        <Faq/>
      </div>
    </div>
  )
}

export default App
