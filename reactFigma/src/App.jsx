import { useState } from 'react'
import './App.css'
import Profilecard from './page/Profilecard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Profilecard/>
    </>
  )
}

export default App
