
import './navbar.css'
export default function Navbar() {
  
  return (
    
        <header className='bg-slate-950 pb-[50px] text-white '>
          <button className='icon-menu' 
          > </button>
              

            <nav  id='nav' className='flex  justify-between items-center p-[35px]'>
                <a href="#home" className='text-[30px] font-[600] logo'>EduBridge</a>
            <ul className='flex gap-[30px] text-[14px]' >
                <li >
                <a href="#home" className='hover:text-red-500 transition-all duration-300'>Home</a>
                </li>

                <li >
                <a href="#product" className='hover:text-red-500 transition-all duration-300'>Product</a>
                </li>

                <li >
                <a href="#main" className='hover:text-red-500 transition-all duration-300'>pricing</a>
                </li>

                <li >
                <a href="#contact" className='hover:text-red-500 transition-all duration-300'>Contact</a>
                </li>
            </ul> 
               <div className='text-[14px] link'>
            <a href="" className='  log m-[30px] hover:text-blue-400 transition-all duration-300'>Log In</a>
            <a href="" className=' join border-1 border-blue-400 p-[10px] pr-[25px] pl-[25px] bg-blue-400 rounded-[10px] hover:bg-blue-500 border-blue-500 transition-all duration-300 '>Join Us</a>
               </div>
            </nav>

        
        </header>
  
  )
}
