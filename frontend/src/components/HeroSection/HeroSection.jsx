import React from 'react'
import './herosection.css'
import HeroCards from './HeroCards'
import Box from '@mui/material/Box'
// import { useNavigate } from 'react-router-dom'
const HeroSection = () => {
  // const navigate=useNavigate()
  return (
    <>
    <Box 
    // onClick={() => navigate('/products')}
     className='heroimg'>
        <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2026-01/Frame-1437256605-2-2.jpg" alt="" />
    </Box>
    <Box sx={{mb:4}}>
    <HeroCards/>
    </Box>
    </>
  )
}

export default HeroSection