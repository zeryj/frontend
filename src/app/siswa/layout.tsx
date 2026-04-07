import React from 'react'
import SidebarSiswa from '@/components/sidebarSiswa'


const layout = ({ children}: {children:React.ReactNode}) => {
  return (
    <div className='flex h-screen relative'>
      <SidebarSiswa />
      {children}

    </div>
  )
}

export default layout