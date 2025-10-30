import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'    
import Index from './pages/index'
import Article from './pages/article'
import Login from './pages/login/login'
import Manage from "./pages/manage"
import Register from './pages/login/register'
import { AuthProvider } from './context/AuthContext'
function App(){
    return (
        <AuthProvider>
            <BrowserRouter>
            <Routes>
                <Route path="/" element={<Index />}></Route>
                <Route path="/article/:id" element={<Article />}></Route>
                <Route path="/login" element={<Login />}></Route>
                <Route path="/register" element={<Register />}></Route>
                <Route path="/manage/*" element={<Manage />}></Route>
            </Routes>
            </BrowserRouter>
        </AuthProvider>

    )
}
export default App