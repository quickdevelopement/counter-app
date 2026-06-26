import { useState } from 'react'
function App() {
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    // if(count > 10) alert("🌺 Gread Job!")
    setCount(prev => prev + 1)
  }

  const handleDecrement = () => {
    if (count > 0) setCount(prev => prev - 1)
  }

  const handleReset = () => [
    setCount(0)
  ]

  return (
    <>
      <div className='flex justify-center items-center'>
        <div className='text-center mt-20 w-92 h-92 bg-gray-200 p-10 shadow-xl round-md'>
          <h1 className='text-4xl'>Counter App</h1>
          <h2 className='text-3xl font-bold my-5'>Count: {count}</h2>

          <div className='mt-5'>
            <button className='border-gray-200 border-1 w-24 text-2xl font-bold text-white bg-green-500 ' onClick={handleIncrement}>➕</button>
            <button className='border-gray-200 border-1 w-24 text-2xl font-bold text-white bg-red-500' onClick={handleDecrement}>➖</button>
            <button className='border-gray-200 border-1 w-24 text-2xl font-bold text-white bg-yellow-500' onClick={handleReset}>💱</button>
          </div>

        </div>
      </div>
    </>
  )
}

export default App
