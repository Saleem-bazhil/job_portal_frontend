import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Recruiters from './forRecuters/Recruiters.jsx'
import Candidate from './candidatePage/Candidate.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from './authentication/Signup.jsx'
import Login from './authentication/Login.jsx'
import UploadForm from './candidatePage/UploadForm.jsx'
import JobUploadForm from './forRecuters/JobUploadForm.jsx'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("user"));

  useEffect(() => {
    const update = () => setIsLoggedIn(!!localStorage.getItem("user"));
    window.addEventListener("userChanged", update);
    window.addEventListener("storage", update);

    return () => {
      window.removeEventListener("userChanged", update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return (
    <>
    <BrowserRouter>
    {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}
    <Routes>
      <Route path="/home" element={<>
      <Hero />
      <Features />
      </>} />
      <Route path="/candidate" element={<Candidate />} />
      <Route path='/upload-profile' element={<UploadForm/>}/>
      <Route path="/recruiters" element={<Recruiters />} />
      <Route path='/job-upload' element={<JobUploadForm/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/' element={<Login/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
