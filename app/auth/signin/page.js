"use client"
import { signIn } from 'next-auth/react'
import Image from 'next/image'
import React from 'react'

function signin() {
  return (
    <div 
    onClick={ () => signIn("google")} 
    className='bg-black min-h-screen w-full grid grid-cols-1 md:grid-cols-2'
    >
      <div className='w-full items-center flex justify-center'>
        <svg 
          className="h-[50%] w-[50%] stroke-white"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <g>
            <path d="M16.24 3H20L13.76 10.19 21 21h-5.24l-4.2-5.66L7.12 21H3l6.64-8.47L3 3h5.24l3.92 5.29L16.24 3z" />
          </g>
        </svg>
      </div>
      <div className='w-full flex flex-col items-center justify-center text-white'>
        <h1 className='text-6xl font-bold'>Happening Now</h1>
        <h2 className='pb-12 pt-4 text-4xl'>Join Today</h2>
        <button 
        className='rounded-full bg-white text-black 
        flex space-x-2 text-lg px-10 py-2 hover:bg-transparent hover:text-white
        hover:border-white/50 border-transparent border
        transition duration-300 ease-in-out cursor-pointer'
        onClick={ () => signIn("google")}>
          <p>Signin with</p>
          <Image alt='google-logo' src="/google.png" width={32} height={32}/>
        </button>
      </div>
    </div>
  )
}

export default signin