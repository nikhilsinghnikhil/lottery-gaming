import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Lottery from './Lottery'
import TicketNum from './TicketNum'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      < Lottery />
    </>
  );
}

export default App
