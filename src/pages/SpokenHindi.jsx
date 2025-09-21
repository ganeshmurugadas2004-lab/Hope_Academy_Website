import React from 'react';
import Navbar from '../components/Navbar';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const SpokenHindi = () => {

  const navigate = useNavigate();

  const handleContact = () => {
    navigate('/'); // go back to home
    setTimeout(() => {
      const section = document.getElementById("Contact");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 200);
  };

  return (
      <motion.div
      initial={{opacity:0,x:100}}
        transition={{duration: 1.5}}
        whileInView={{opacity:1,x:0}}
        viewport={{once:true}}
        className="min-h-screen bg-cover bg-center flex flex-col items-center w-full overflow-hidden"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url('/bg1.jpg')",
        }}
      >
        <Navbar />
  
        {/* Main Container */}
  <div className="flex flex-col md:flex-row items-center md:items-start 
      bg-white/80 rounded-2xl shadow-lg p-12 mt-32 max-w-6xl w-full">
  
          {/* Left Side Image */}
          <div className="w-full md:w-1/2 flex justify-center p-4 drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]">
            <img
              src={assets.hin_img}
              alt="Spoken Hindi"
              className="rounded-2xl shadow-md w-[90%] h-auto object-cover"
            />
          </div>
  
          {/* Right Side Content */}
          <div className="w-full md:w-1/2 mt-6 md:mt-0 md:ml-10 text-center md:text-left">
            <h1 className="text-4xl font-bold text-indigo-800 mb-8 mt-8 drop-shadow-[0_0_8px_rgba(0,0,0,0.3)]">
              Spoken Hindi Classes
            </h1>
            <p className="text-blue-700 font-bold leading-relaxed mb-8 tracking-wider">
              Our Spoken Hindi classes help students communicate confidently and effectively in Hindi. We focus on vocabulary, grammar, pronunciation, and everyday conversation practice. The course is suitable for beginners as well as advanced learners.
            </p>
  
            {/* Duration */}
            <p className="text-lg font-semibold text-gray-800 mb-8">
              📅 Duration: 3 Months
            </p>
  
            <p className="text-gray-700 leading-relaxed mb-6">
              For more details, Contact Us
            </p>
  
            {/* Contact Button */}
            <button
            onClick={handleContact}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition-all"
          >
            Contact Us
          </button>
          </div>
        </div>
      </motion.div>
    );
};

export default SpokenHindi;
