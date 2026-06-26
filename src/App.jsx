import { useState } from 'react'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='text-center mt-20'>
        <h1 className='text-4xl'>Counter App</h1>
        <h2 className='text-2xl font-bold'>Count: {count}</h2>

        <div className='mt-2'>
          <button className='border-gray-200 border-1 w-24 text-2xl font-bold text-white bg-green-500 text-white' onClick={() => setCount(count - 1)}>-</button>
          <button className='border-gray-200 border-1 w-24 text-2xl font-bold text-white bg-red-500' onClick={() => setCount(count + 1)}>+</button>
          <button className='border-gray-200 border-1 w-24 text-2xl font-bold text-white bg-yellow-500' onClick={() => setCount(0)}>⟳</button>
        </div>

      </div>
    </>
  )
}

export default App
