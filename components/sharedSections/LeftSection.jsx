'use client'
import { navLinks } from '@/app/page'
import { activeNavLinkAtom } from '@/app/store';
import React, { useState } from 'react'
import { useRecoilState } from 'recoil';

function LeftSection() {
      const [activeNavLink, setActiveNavLink] = useRecoilState(activeNavLinkAtom);
    
  return (
    <div className="col-span-1 h-full flex flex-col items-start justify-start pt-2 px-10">
        <span className="px-4 mb-4">
          <svg className="h-8 w-8 stroke-white" viewBox="0 0 24 24" aria-hidden="true">
            <g>
              <path d="M16.24 3H20L13.76 10.19 21 21h-5.24l-4.2-5.66L7.12 21H3l6.64-8.47L3 3h5.24l3.92 5.29L16.24 3z" />
            </g>
          </svg>
        </span>

        {navLinks.map((link) => (
          <span
            onClick={() => setActiveNavLink(link.title)}
            key={link.id}
            className={`flex space-x-4 items-start justify-start text-white hover:bg-[#1d1d1d] rounded-full py-2 cursor-pointer px-4 ${
              activeNavLink === link.title ? "font-bold" : "font-normal"
            }`}
          >
            <>{link.icon}</>
            <p className="text-xl">{link.title}</p>
          </span>
        ))}

        <span className="w-full items-center justify-center flex mt-4">
          <button className="post-button w-full">post</button>
        </span>
      </div>
  )
}

export default LeftSection