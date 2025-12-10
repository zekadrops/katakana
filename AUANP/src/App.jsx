import Login from "./Login"
import Register from "./Register"
import { Routes, Route, Link } from 'react-router-dom';
import Homepage from "./Homepage";
import ProtectedRoute from "./components/ProtectedRoute";
import Chapters from "./Chapter";


function App() {




  return (

    <>
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/homepage" element={<ProtectedRoute><Homepage></Homepage></ProtectedRoute>}></Route>
        <Route path="/chapter/:chapterId/:mangaId" element={<Chapters />} />
      </Routes>
    </>



  )
}

export default App