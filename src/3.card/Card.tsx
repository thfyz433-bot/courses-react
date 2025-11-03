
import '../3.card/card.css'
import '../svg.css'
import {CardData} from './CardData.tsx'

export default function Card() {
  return (
    <div id='home' className="container bg-slate-950 flex pr-[100px] pl-[100px]">
       {CardData.map((card)=>{

           return(
                
            <div  className='card bg-white p-[20px] text-left rounded-[30px] m-[10px] mb-[50px]' style={{padding:card.padding}}>
        <span id='icon-card' style={{color:card.color,backgroundColor:card.bgcolor}} className='text-[25px] pt-[10px] pb-[10px] inline-block p-[20px] rounded-[10px]'>{card.img}</span>
        <h2 className='text-[20px] font-[600] text-slate-950'>{card.title}</h2>
        <span className='svg1'>{card.div}</span>
        <p className='text-[14px]'>{card.description}</p>
    </div>

           )
           }
      )}
    
    </div>
  )
}
