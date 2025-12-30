import { ArrowRight } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

function HomePage() {
    const navLinks = [
        {name: 'About Us', path: '/about'},
        {name: 'Services', path: '/services'},
        {name: 'Our Team', path: '/team'},
        {name: 'Blog', path: '/blog'},
        // {name: 'Contact Us', path: '/contact', icon: '/Image/right-arrow.png'}
    ]
  return (
    <div>
        <div className='flex h-screen'>
            {/* Left homepage */}
            <div className='bg-[#233A32] w-full'>
                {/* Nav Links */}
                <div className='flex justify-center m-8'>
                    <div className='text-white text-2xl'>
                        <span>Insmile</span>
                    </div>
                    <div className='ml-auto flex'>
                    {navLinks.map(item => 
                        <div key={item.name} className='text-[#C6D6CC] px-3'>
                            <Link to={item.path} className="link-underline">{item.name}</Link>
                        </div>
                    )}
                    </div>
                </div>

                {/* Homepage Info */}
                <div className="text-white mt-36 ml-8">
                    {/* Heading */}
                    <h1 className="text-7xl leading-tight font-[Poppins] font-semibold text-white">
                        {/* First line */}
                        <div className="flex items-center gap-4">
                            <span>Redefining</span>

                            <span className="w-[160px] h-[56px] rounded-full overflow-hidden inline-flex">
                            <img
                                src="/Image/person1.png"
                                alt=""
                                className="w-full h-full object-cover"
                            />
                            </span>
                        </div>
                        {/* Second line */}
                        <div>the Dental Care</div>
                        {/* Third line */}
                        <div>Experience</div>
                    </h1>


                    {/* Paragraph */}
                    <p className="mt-4 max-w-xl text-sm text-gray-200 font-[Poppins]">
                        Modern technology, expert care, and a patient-first
                        approach to transform your dental visits.
                    </p>

                    {/* Button */}
                    <div className="mt-24 w-[260px]">
                        <button className="flex items-center justify-between font-[Poppins] w-full py-2 px-4 rounded-full text-black bg-[#C6D6CC] cursor-pointer">
                        <span>Book an Appointment</span>
                        <span className="bg-black rounded-full p-2 text-white">
                            <ArrowRight size={18} />
                        </span>
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-4 ml-8 mt-24">
                    {/* Avatar stack */}
                    <div className="flex -space-x-5">
                        <img
                        src="/Image/client1.png"
                        alt=""
                        className="w-17 h-17 rounded-full border-2 border-[#24362F] object-cover"
                        />
                        <img
                        src="/Image/client2.png"
                        alt=""
                        className="w-17 h-17 rounded-full border-2 border-[#24362F] object-cover"
                        />
                        <img
                        src="/Image/client3.png"
                        alt=""
                        className="w-17 h-17 rounded-full border-2 border-[#24362F] object-cover"
                        />
                        <img
                        src="/Image/client4.png"
                        alt=""
                        className="w-17 h-17 rounded-full border-2 border-[#24362F] object-cover"
                        />
                    </div>

                    {/* Text */}
                    <div className="text-white font-[Poppins]">
                        <p className="text-[24px] font-semibold">1.5K+</p>
                        <p className="text-sm text-gray-300">Happy Patients</p>
                    </div>
                </div>


            </div>
            {/* Right Homepage */}
             <div className='relative w-full h-screen min-h-[600px] max-h-[926px]'>
        <img 
          className='w-full h-full object-cover' 
          src='/Image/home.png'
          alt="Amrit Palace Restaurant"
        />
        <div className='absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-transparent'></div>
            </div>
        </div>
    </div>
  )
}

export default HomePage