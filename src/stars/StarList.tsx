
import '../stars/star.css'
import { StarData } from './StarData.tsx'

export default function StarList() {
  return (
    <section id="main" className=' star1  flex pr-[100px] pl-[100px] pb-[100px] gap-[130px]'>
      
      {StarData.map((star=> {
        return(
           <div key={star.id} className="container w-[250px]  text-center">
            <span className=' text-[20px] mb-[10px] inline-block'>{star.star}</span>
            <p className='text-[14px] mb-[10px] text-gray-600'>{star.description}</p>
            <div className="section flex-2  relative bottom-[40px] ">
                <img className='w-[50px] rounded-[50px] relative top-[45px]' src={star.img} alt={star.name} />
                <p className='text-[14px] ml-[10px] font-[600] text-blue-400 '>{star.name}</p>
                <p className='text-[15px]  ml-[10px] font-[600]'>{star.job}</p>
                
            </div>
           </div>
        );
      }))}

    </section>
  )
}
