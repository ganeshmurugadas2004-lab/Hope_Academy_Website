import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Courses from './components/Courses'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import Footer from './components/Footer'

// Import Router
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import course detail pages
import SpokenEnglish from './pages/SpokenEnglish';
import SpokenHindi from './pages/SpokenHindi';
import Tally from './pages/Tally';
import GST from './pages/GST';
import IELTS from './pages/IELTS'
import Consultancy from './pages/Consultancy'
import ContactRedirect from './pages/ContactRedirect'

const App = () => {
  return (
    <Router>
    <div className='w-full overflow-hidden'>
      <Routes>
          {/* Home Page */}
          <Route 
            path="/" 
            element={
              <>
                <Header />
                <About />
                <Courses />
                <Testimonials />
                <Contact />
                <Footer />
              </>
            } 
          />

          {/* Course Detail Pages */}
          <Route path="/spoken-english" element={<SpokenEnglish />} />
          <Route path="/spoken-hindi" element={<SpokenHindi />} />
          <Route path="/tally" element={<Tally />} />
          <Route path="/gst" element={<GST />} />
          <Route path="/ielts" element={<IELTS />} />
          <Route path="/consultancy" element={<Consultancy />} />
          <Route path="/contact" element={<ContactRedirect />} />
        </Routes>
    </div>
    </Router>
  )
}

export default App