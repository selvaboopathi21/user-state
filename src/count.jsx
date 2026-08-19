import { useState } from 'react'

function Count() {
  const [count, setCount] = useState(0)
  function handleDecrement() {
    if (count > 0) {
      setCount(count - 1)
    }
  }
  function handleReset() {
    setCount(0)
  }
  function handleIncrement() {
    setCount(count + 1)
  }
  return (
    <main className="min-h-screen  bg-gray-300 text-slate-100 flex items-center justify-center p-4">
      <section 
        className="w-full w-100 max-w-sm  bg-white transition-transform duration-700 hover:-translate-y-3  hover:bg-amber-100 transition-colors duration-800 ease-in-out border  border-slate-800 rounded-2xl p-8 shadow-2xl text-center"
        aria-labelledby="counter-title"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-orange-500 mb-1">
          React useState project
        </p>
        
        <h1 id="counter-title" className="text-2xl font-bold text-black mb-6">
          Counter Application
        </h1>

        <output className="block text-6xl font-black text-black my-6" aria-live="polite">
          {count}
        </output>

        <p className={`text-sm font-medium transition-all mb-6 min-h-[20px] ${
          count === 0 ? 'text-amber-400 opacity-100' : 'opacity-0'
        }`}>
          Minimum limit reached
        </p>

        <div className="flex justify-center gap-3">
         
          <button 
            type="button" 
            className="px-4 py-2.5 bg-red-600 hover:bg-red-500 active:scale-95 text-white font-semibold rounded-xl shadow-lg shadow-red-900/20 transition-all disabled:bg-slate-800 disabled:text-slate-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
            onClick={handleDecrement} 
            disabled={count === 0}
          >
            Decrement
          </button>
          
          <button 
            type="button" 
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 font-semibold rounded-xl border border-slate-700 transition-all" 
            onClick={handleReset}
          >
            Reset
          </button>
          
          <button 
            type="button" 
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-semibold rounded-xl shadow-lg shadow-blue-900/20 transition-all" 
            onClick={handleIncrement}
          >
            Increment
          </button>
        </div>
      </section>
    </main>
  )
}

export default Count