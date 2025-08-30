import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MovieList from './MovieList';
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <MovieList />
    </div>
    </>
  )
}

export default App
