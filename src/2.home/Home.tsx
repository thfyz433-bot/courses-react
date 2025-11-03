
import '../2.home/home.css'


export default function Home() {
  return (
    <section  className='text-center pb-[20px]  bg-slate-950 text-white '>
        <div id='div-container' className="container pr-[300px] pl-[300px] ">
           <div className="home-header">
            <span className='text-[15px] font-[600] text-red-500'>Join Us</span>
            <h1 className='text-[40px] font-[700] text-pink-200'>Best Learning <br /> Opportuities</h1>
            <p id='p' className='pt-[20px] pb-[30px] text-[15px]  text-pink-200 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Ducimus dolore explicabo, amet aperiam quasi nemo!</p>
            <a href="#home" id='button' className='mr-[10px] text-[13px] font-[500] rounded-[10px] bg-red-500 border-1 border-red-500 pr-[20px] pl-[20px] p-[10px] hover:bg-red-600 transition-all duration-300 border-red-600'>Get Quote Now</a>
            <a href="#home" id='button' className='ml-[10px] text-[13px] rounded-[10px] border-1 text-red-500  border-red-500 pr-[20px] pl-[20px] p-[10px] hover:text-pink-200 transition-all duration-300'>Learn More</a>
           </div>
           
        </div>
          <section className='container pt-[100px] pl-[100px] pr-[100px] p-[20px]'>
        <div className="container-card flex gap-[50px]  text-gray-700 p-[20px]">

        </div>
    </section>
    </section>
  )
}
