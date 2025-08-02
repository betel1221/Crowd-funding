import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  return (
 <div className="min-h-screen flex items-center justify-center bg-white">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl w-full p-4">

    {/* Left Column */}
    <div className="flex flex-col gap-6">

      {/* Text + First Image in a row */}
      <div className="flex flex-row pb-0 gap-4 items-center">
        {/* Text Section */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold mb-2 text-black">Gallery</h1>
          <p>
            Sample text. Click to select the text box. Click again or double click to start editing the text.
          </p>
        </div>

        {/* First Image */}
        <img
          src="/img1.jpg"
          className="w-48 h-48 object-cover rounded flex-shrink-0"
          alt="Image 1"
        />
      </div>

      {/* Second Image Below */}
      <img
        src="/img4.jpg"
        className="w-full h-48 object-cover rounded"
        alt="Image 3"
      />
    </div>

    {/* Right Column */}
    <div>
      <img
        src="/img2.jpg"
        className="w-full h-[400px] object-cover rounded"
        alt="Image 2"
      />
    </div>

  </div>
</div>





  );
}

export default App
