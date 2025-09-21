import React, { useEffect, useState } from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showMobileMenu]);

  // Navigate to home and scroll to section
  const handleNavigation = (id) => {
    navigate('/'); // go back to home page
    setTimeout(() => {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100); // delay so Home renders first
    setShowMobileMenu(false);
  };

  return (
    <div className='absolute top-0 left-0 w-full z-10'>
      <div className='container mx-auto flex justify-between items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent'>
        <img src={assets.logo} alt="Logo" className="w-40 h-auto object-contain" />

        <ul className='hidden md:flex gap-7 text-white'>
          <button onClick={() => handleNavigation("Header")} className='cursor-pointer hover:text-gray-400'>Home</button>
          <button onClick={() => handleNavigation("About")} className='cursor-pointer hover:text-gray-400'>About</button>
          <button onClick={() => handleNavigation("Courses")} className='cursor-pointer hover:text-gray-400'>Courses</button>
          <button onClick={() => handleNavigation("Testimonials")} className='cursor-pointer hover:text-gray-400'>Testimonials</button>
        </ul>

        <button 
        onClick={() => window.open("https://youtube.com/@kathir_spoken_english?si=QAyAPsZYC4tuGtWD", "_blank")}
        className='hidden md:block bg-white px-8 py-2 rounded-full'>
        Subscribe our YT Channel
        </button>

        <img
          onClick={() => setShowMobileMenu(true)}
          src={assets.menu_icon}
          className='md:hidden w-7 cursor-pointer'
          alt=""
        />
      </div>

      {/* Mobile-menu */}
      <div className={`md:hidden ${showMobileMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 overflow-hidden bg-white transition-all`}>
        <div className='flex justify-end p-6 cursor-pointer'>
          <img onClick={() => setShowMobileMenu(false)} src={assets.cross_icon} className='w-6' alt="" />
        </div>
        <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
          <button onClick={() => handleNavigation("Header")} className='px-4 py-2 rounded-full inline-block'>Home</button>
          <button onClick={() => handleNavigation("About")} className='px-4 py-2 rounded-full inline-block'>About</button>
          <button onClick={() => handleNavigation("Courses")} className='px-4 py-2 rounded-full inline-block'>Courses</button>
          <button onClick={() => handleNavigation("Testimonials")} className='px-4 py-2 rounded-full inline-block'>Testimonials</button>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
