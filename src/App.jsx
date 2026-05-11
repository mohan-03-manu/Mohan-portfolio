import React from 'react'
import User from "./assets/manu.jpeg"
import { MdAddIcCall } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { ConfettiButton } from "@/components/magicui/confetti"
import BlurFade from "@/components/magicui/blur-fade";

function App() {
  return (
    <>
    <BlurFade delay={0.5} inView>
    <section className='mt-12 mx-auto max-w-2xl'>

      <div className="flex gap-14 items-center">
       <div className="">
        <p className='font-medium mt-2 text-lg'>HI THERE I'M</p>
        <h1 className='text-4xl font-black'> Mohan Kumar </h1>
        <p className='font-semibold text-blue-500 mt-1 text-lg'>Frontend Developer and a competitive athlete. </p>
        <div className="flex mt-2 gap-3">
          <a href="" className='text-2xl'><FaLinkedin /></a>
          <a href=""  className='text-2xl'><IoIosMail /></a>
          <a href=""  className='text-2xl'><MdAddIcCall /></a>
        </div>
       </div>
         <img src={User} className='h-40 w-40 rounded-full  object-cover shadow-lg' alt="profile" />
      </div>
    </section>

    <section className='mt-12 mx-auto max-w-2xl'>
       <h1 className='text-3xl font-black'>About Me</h1>
       <p className='font-light text-neutral-600 '>A Civil Engineering graduate (BE) turned frontend developer and athlete, driven by discipline, consistency, and performance. I combine engineering fundamentals, athletic mindset, and modern web technologies to create impactful, user-centric digital solutions.</p>
    </section>
    
    <section  className='mt-12 mx-auto max-w-2xl'>
    <h1 className='text-3xl font-black'>Projects</h1>
    <p className='font-light text-neutral-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus, nisi.</p>
    
     <div className="mt-6">
       <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="https://i.pinimg.com/1200x/0c/cc/0a/0ccc0ad61d6a1b18f7d53e636ba0979c.jpg"  className='h-12 rounded-full' alt="image1" />
          <div>
            <h1 className='text-sm'>project1</h1>
            <p className='text-xs'>Lorem ipsum dolor sit amet consectetur.</p>
          </div>
        </div>
        <p className='text-neutral-500 text-sm font-light'>github link</p>
       </div>
     </div>

    <div className="mt-6">
       <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="https://i.pinimg.com/736x/69/4e/91/694e91859acd2187837722588f1d452e.jpg"  className='h-12 rounded-full' alt="image2" />
          <div>
            <h1 className='text-sm'>project2</h1>
            <p className='text-xs'>Lorem ipsum dolor sit amet consectetur.</p>
          </div>
        </div>
        <p className='text-neutral-500 text-sm font-light'>github link</p>
       </div>
     </div>

     <div className="mt-6">
       <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="https://i.pinimg.com/736x/e6/31/f1/e631f170b5dfc882ed2845b521653ecb.jpg"  className='h-12 rounded-full' alt="image3" />
          <div>
            <h1 className='text-sm'>project3</h1>
            <p className='text-xs'>Lorem ipsum dolor sit amet consectetur.</p>
          </div>
        </div>
        <p className='text-neutral-500 text-sm font-light'>github link</p>
       </div>
     </div>

    </section>

    <section className="mt-12 mb-36 max-w-2xl mx-auto">
    <h1 className='text-2xl font-black'>Get in Touch</h1>
          <p className='font-light text-neutral-500'>Thank you for your time and consideration. For inquiries regarding my portfolio, technical background, I can be reached at [email address]. </p>
          <div className="relative">
           <ConfettiButton className="mt-4 px-5 font-light rounded-full"> Mail me🎉</ConfettiButton>

          </div>
     </section>
     </BlurFade>    
    </>
  )
}

export default App
