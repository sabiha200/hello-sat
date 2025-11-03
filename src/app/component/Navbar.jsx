import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-center gap-30 py-5 px-5 bg-white items-center'>
      <Link href="/" className='text-xl text-black'> Home </Link>
      <Link href="/about" className='text-xl text-black'>About</Link>
    </div>
  )
}

export default Navbar