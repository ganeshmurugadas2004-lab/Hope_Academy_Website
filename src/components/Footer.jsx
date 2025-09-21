import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden' id='Footer'>
        <div className='container mx-auto flex flex-col md:flex-row justify-between items-start'>
            <div className='w-full md:w-1/3 mb-8 md:mb-0'>
                <img className='w-48 mt-0' src={assets.logo} alt="" />
                <p className='text-gray-400 mt-2'>Hope Academy empowers students with skills and confidence to achieve their dreams through practical and effective learning.</p>
            </div>
            <div className='w-full md:w-1/5 mb-8 md:mb-0'>
              <h3 className='text-white text-lg font-bold mb-4'>Comapny</h3>
              <ul className='flex flex-col gap-2 text-gray-400'>
                <a href="#Header" className='hover:text-white'>Home</a>
                <a href="#About" className='hover:text-white'>About</a>
                <a href="#Contact" className='hover:text-white'>Contact Us</a>
                <a href="#" className='hover:text-white'>Privacy policy</a>
              </ul>
            </div>
            <div className='w-full md:w-1/3'>
              <h3 className='text-white text-lg font-bold mb-4'>Subscribe to Social Media Platforms</h3>
              <p className='text-gray-400 mb-4 max-w-80'>Youtube, Instagram, Facebook, X.</p>
              <div className='flex gap-2'>
                <button onClick={() => window.open("https://youtube.com/@kathir_spoken_english?si=QAyAPsZYC4tuGtWD", "_blank")} className='py-2 px-4 rounded bg-blue-500 text-white'>YouTube</button>
                <button onClick={() => window.open("https://www.instagram.com/kathir_spoken_english_?igsh=YzlvMTNrZDV4bW8x", "_blank")} className='py-2 px-4 rounded bg-blue-500 text-white'>Instagram</button>
                <button className='py-2 px-4 rounded bg-blue-500 text-white'>Facebook</button>
                <button className='py-2 px-4 rounded bg-blue-500 text-white'>X</button>
              </div>
            </div>
        </div>
        <div className='border-t border-gray-700 py-4 mt-10 text-center text-gray-500'>
          Copyright 2025 © Hope Academy. All Right Reserved.
        </div>
    </div>
  )
}

export default Footer