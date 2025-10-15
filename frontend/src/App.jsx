
import './App.css'

function App() {


  return (
    <div className= 'container mx-auto'>
       <p className = "text-2xl font-bold flex pl-11 w-2xl text-gray-800 text-center hover:bg-orange-400">Hello From React</p> 
       <div className= "bg-blue-400 mt-5 w-24 active:bg-red-300 transition-colors duration-150 focus:animate-ping">
        Width & Height 
       </div>
       <div className='flex items-center mt-5 gap-4'>
            <div className="bg-blue-300 w-20 h-20"/>
            <div className="bg-blue-300 w-20 h-20"/>
       </div>
        <div className='grid grid-cols-2 gap-4'>
            <div className="bg-blue-500 h-20"/>
            <div className="bg-blue-500 h-20"/>
       </div>
        

    </div>
  )
}

export default App
