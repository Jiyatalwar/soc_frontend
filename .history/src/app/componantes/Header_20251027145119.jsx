'use client'
import Link from 'next/link';
import React, { useState } from 'react';
import DemoFormPopup from './DemoFormPopup'; // Import the new component

const Header = () => {
  // State to control the visibility of the pop-up form
  const [showDemoPopup, setShowDemoPopup] = useState(false);

  // scripts for download datasheet from button
   const handleDownloadDatasheet = () => {
    const link = document.createElement('a');
    link.href = '/Asests/SOCaaS_Datasheet.pdf';
    link.download = 'SOCaaS_Datasheet.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenDemoPopup = () => {
    setShowDemoPopup(true);
  };

  const handleCloseDemoPopup = () => {
    setShowDemoPopup(false);
  };

  return (
    <div>
       {/* navbar section */}
      <nav className="bg-white shadow-md">
      <div className="max-w-screen-xl mx-auto px-3 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="https://binaryglobal.com/">
           <img
              src="Asests/Binary Logo Blue 1.png"
                alt="Logo"
                width={120}
                height={30}/>

          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-4">
          <a href="https://www.youtube.com/@binaryglobal" target="_blank" rel="noopener noreferrer" className='hover:scale-150 transition-transform hover:bg-blue-100 rounded-full '>
            <img
              src="Asests/icons8-youtube-50.png"
                alt="binary global youtube "
                width={24}
                height={24}/>
          </a>
          <a href="https://x.com/binaryglobaldel" target="_blank" rel="noopener noreferrer" className='hover:scale-150 transition-transform hover:bg-blue-100 rounded-full '>
             <img
              src="Asests/icons8-twitter-50.png"
                alt="binary global twitter "
                width={24}
                height={24}/>
          </a>
          <a href="https://www.linkedin.com/company/binaryglobal/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className='hover:scale-150 transition-transform hover:bg-blue-100 rounded-full'>
             <img
              src="Asests/icons8-linkedin-50.png"
                alt="binary global linkdin"
                width={24}
                height={24}/>
          </a>
        </div>
      </div>
    </nav>
    {/* navbar section end  */}


    {/* header section  */}
    <header className="">
      {/* hero section */}

<section className="w-full sm:h-[500px] h-[600px] bg-gradient-to-r from-[#5C258D] to-[#4389A2]  relative">
  {/* Background image for small screens */}
<div
    className="md:hidden  absolute inset-y-0 left-4 right-4 bg-contain bg-no-repeat bg-center rounded-xl z-0"
    style={{ backgroundImage: "url('Asests/image.png')" }}
    aria-hidden="true"
  ></div>
  <div className="grid grid-cols-1 md:grid-cols-2 h-full relative z-10">
    {/* Left Column: Hero Content */}
    {/* Apply slideInLeft to the content column */}
  <div data-animate="slideInLeft" className="flex flex-col justify-center px-6 py-8 md:px-12 md:py-16">
      <h1 className=" sm:ml-24  sm:text-[70px] text-5xl font-black text-white  mb-4">
       SOC as a Service<br/>
       <span className='sm:font-bold  sm:text-[60px] text-white '>(SOCaaS)</span>
      </h1>
      <p className=" sm:ml-24 sm:text-3xl text-lg  text-white  font-bold mb-5 ">
       Smart. Scalable. Always On.
      </p>
      <p className=" sm:ml-24 sm:text-xl text-lg text-left text-white  font-thin  mb-6">
       Next-gen Security Operations Center as a Service,
       tailored for the modern enterprise.
      </p>
      <div className="sm:ml-24 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 ">
        <button
            onClick={handleOpenDemoPopup} // Attach the new click handler
            className=" transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 inline-block bg-[#6930c3] text-white font-bold  border-2  border-blue-100  px-6 py-3 rounded-full text-lg hover:bg-[#c55df6] hover:text-white  whitespace-nowrap">
            Free SOCaaS Demo
        </button>
        <button 
         onClick={handleOpenDemoPopup} className=" transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110  inline-block bg-transparent border-2  font-bold border-blue-100 text-white px-6 py-3 rounded-full text-lg hover:bg-[#c55df6] hover:text-white whitespace-nowrap">
           Speak to a Cybersecurity Expert
        </button>
        <button
                  onClick={handleDownloadDatasheet}
                  className="transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 inline-block
                  bg-transparent border-2 font-bold border-blue-100 text-white  px-6 py-3 rounded-full text-lg hover:bg-[#c55df6]
                  hover:text-white whitespace-nowrap"
                >
                  Download the SOCaaS Datasheet
                </button>
      </div>
    </div>

    {/* Right Column: Hero Image (visible only on md and larger screens) */}
    {/* Apply slideInRight to the image column */}
  <div data-animate="slideInRight" className="relative hidden md:block">
      <img
        src="Asests/image.png"
        alt="Hero Image"
        className="object-contain  sm:ml-50 "
        width={513}
        height={513}
      />
    </div>
  </div>
</section>

{/* hero section end  */}

    </header>
   {/* header section end  */}

   {/* Render the popup form if showDemoPopup is true */}
   {showDemoPopup && <DemoFormPopup onClose={handleCloseDemoPopup} />}
    </div>
  )
}

export default Header