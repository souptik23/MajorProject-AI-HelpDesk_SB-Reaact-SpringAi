import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import ChatHome from '@/pages/ChatHome.jsx'
import ChatPage from '@/pages/ChatPage.jsx'
import LoginPage from '@/pages/LoginPage.jsx'
import ComingSoon from '@/pages/ComingSoon.jsx'
import SignupPage from '@/pages/SignupPage.jsx'
import DeveloperPage from '@/pages/DeveloperPage.jsx'
import AllTicketsPages from './pages/AllTicketsPages.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>
    
      <Routes>
        <Route path="" element={<ChatHome/>} />  
        <Route path="app" element={<App />} />
        <Route path="chat" element={<ChatPage/>} />
        <Route path="login" element={<LoginPage/>} />
        <Route path="comingsoon" element={<ComingSoon />} />
        <Route path="signup" element={<SignupPage />} />
        <Route path="developer" element={<DeveloperPage />} />
        <Route path="tickets" element={<AllTicketsPages />} />
      </Routes>
    
    </BrowserRouter>
  
  </StrictMode>,
)
