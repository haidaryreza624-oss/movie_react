import './css/App.css'

import Favorite from './components/pages/Favorites'
import Home from './components/pages/home'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'


function App() {
  return (


    <div>
      <Navbar />
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/favorite' element={<Favorite />}></Route>
        </Routes>
      </main>
    </div>
  )
}


export default App
