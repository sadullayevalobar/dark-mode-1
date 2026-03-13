
import { useState } from 'react';
import './App.css';

function App() {
  const [bgcolor, setbgcolor] = useState('bg-white')

  return (
    <div  className={`${bgcolor} ${bgcolor == "bg-white" ? "text-black" : "text-white"} w-full  h-screen `}>
      <div className='flex justify-center'>
        { bgcolor == "bg-white" ? (
          <button onClick={() => setbgcolor("bg-black")} className='bg-blue-500 p-5 rounded-2xl '>
            <i class="fa-solid fa-sun"></i>
          </button>
        ) : (
          <button onClick={() => setbgcolor("bg-white")} className='bg-blue-500 p-5 rounded-2xl '>
            <i class="fa-solid fa-moon"></i>
          </button>
        )
      }

      </div>



      <h1  className='text-2xl'> salom</h1>
    </div>
  );
}

export default App;
