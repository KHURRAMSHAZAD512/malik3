import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-center gap-10 p-5 bg-gray-800 text-white font-bold'>
      <Link href={'/'}>Home</Link>
      <Link href={'/about'}>About</Link>
        <Link href={'/contact'}>Contact</Link>
    </div>
  )
}

export default Navbar
