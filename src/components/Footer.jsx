import React from 'react'
import alfahm from "../image/alfahm.jpeg"

function Footer() {
  return (
    <div
      className="h-[100vh] bg-cover bg-center flex items-center justify-center text-white relative"
      style={{ backgroundImage: `url(${alfahm})` }}
    >
      {/* overlay عشان يغمق الصورة */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* المحتوى */}
      <div className="relative text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          Welcome to My Website
        </h1>
        <p className="text-lg md:text-xl max-w-xl mx-auto">
          This is a beautiful footer section with a background image and overlay text.
        </p>
      </div>
    </div>
  )
}

export default Footer
