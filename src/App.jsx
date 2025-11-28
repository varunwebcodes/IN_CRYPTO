import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Feature from './pages/Feature'
import Pricing from './pages/Pricing'
import Blog from './pages/Blog'
import Home from "./pages/Home";
import CoinDetail from './pages/CoinDetail'
import BlogDetail from "./pages/BlogDetail";
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <div className='bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 min-h-screen w-full'>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          {/* ONLY ONE COIN ROUTE */}
          <Route path="/coin/:coinId" element={<CoinDetail />} />
           <Route path="/blog/:postId" element={<BlogDetail />} />

          <Route path="/feature" element={<Feature />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>

        <Footer/>
      </div>
    </>
  )
}

export default App
