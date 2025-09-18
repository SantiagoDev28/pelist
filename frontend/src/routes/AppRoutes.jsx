import { Route, Routes } from "react-router-dom"

// Rutas de autenticacion
import Login from '../features/auth/components/Login'
import Register from '../features/auth/components/Register' 
import Dashboard from "../features/movies/pages/Dashboard"

const AppRoutes = () => {
    return(
        <Routes>
            <Route path="/" element={<Login/>}/> 
            <Route path="/register" element={<Register/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
        </Routes>

    )
}

export default AppRoutes