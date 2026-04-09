import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
        
        <h1 className="text-3xl font-bold mb-4">Counter App</h1>

        <h2 className="text-4xl font-semibold mb-6">{count}</h2>

        <div className="space-x-3">
          
          

          <button
            onClick={() => setCount(count - 1)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Decrement
          </button>

          <button
            onClick={() => setCount(0)}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            Reset
          </button>

          <button
            onClick={() => setCount(count + 1)}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Increment
          </button>

        </div>

      </div>

    </div>
  );
}

export default Counter;