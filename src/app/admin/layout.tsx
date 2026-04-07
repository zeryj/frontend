import React from 'react'
import SidebarAdmin from '@/components/SidebarAdmin'


const layout = ({ children}: {children:React.ReactNode}) => {
  return (
    <div className='flex h-screen relative'>
      <SidebarAdmin />
      {children}

    </div>
  )
}

export default layout