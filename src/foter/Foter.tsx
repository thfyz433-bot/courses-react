
import '../foter/foter.css'
export default function Foter() {
  return (
    
      <section id="contact" className='foter  bg-slate-950 text-white h-[350px] text-center pt-[70px]'>
        <div  className="container pr-[200px] pl-[200px]">
              <span className='text-[14px] font-[600] text-blue-400 mb-[7px] inline-block'>Practice Advice</span>
              <h2 className='text-[40px] font-[600]'>Join Us</h2>
              <p className='text-[14px] mb-[30px]'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta eligendi accusantium ab nulla, maxime tenetur unde. Commodi molestiae fugit totam.</p>
        </div>
        <div className="input">
            <input type="email" name='amail' pattern='' id='email' className='w-[500px] bg-white border-none focus:outline-none text-gray-700 rounded-[10px] p-[5px] 'placeholder='Your Email' />
            <a href="" className='
            border-1px
             border-blue-500
              bg-blue-500
               text-white
               font-[600]
                p-[8px]
                 rounded-[10px]
                  ml-[-25px]
                             hover:bg-blue-600
                    border-blue-600
                     transition-all
                      duration-300
                       '>Subscribe</a>
        </div>
      </section>
  )
}
