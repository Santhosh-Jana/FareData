import './App.css'

import Menu from './Components/Menu'
import Reservation from './Components/Reservation'
import ReservationForm from './Components/ReservationForm'
import { BrowserRouter , Routes , Route} from "react-router"

function App() {

  return (
    <>

<BrowserRouter>
 <Menu/>
<Routes>
  <Route path="/" element={<Reservation />} />
  <Route path="add" element={<ReservationForm />} />
</Routes>
</BrowserRouter>  
  
    </>
  )
}

export default App
