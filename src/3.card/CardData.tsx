import { CiMap } from "react-icons/ci";
import { FaRegImages } from "react-icons/fa";
import { FaCreditCard } from "react-icons/fa";
import { TfiLayoutLineSolid } from "react-icons/tfi";


export const CardData=[
     
    {

      id:1,
       img:<CiMap/>,
      title:'Books Library ',
      description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto ipsum incidunt magnam aspernatur, esse illum?',
       color:' #E74040',
        bgcolor:'#ffdcd1',
        div:<TfiLayoutLineSolid style={{fontSize:'30px', color:"red"}}/>,

    },

       {
      id:2,
       img:<FaRegImages/>,
      title:'Marcet Analysis',
      description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto ipsum incidunt magnam aspernatur, esse illum?',
        color:' #2dc071',
        bgcolor:'#b9eaa8',
        div:<TfiLayoutLineSolid style={{fontSize:'30px', color:"red"}}/>,

    },

      {
      id:2,
       img:<FaCreditCard/>,
      title:'50+ online courses',
      description:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto ipsum incidunt magnam aspernatur, esse illum?',
        color:' #23a6f0',
        bgcolor:'#b2e3ff',
        padding: '20px' ,
        div:<TfiLayoutLineSolid style={{fontSize:'30px', color:"red"}}/>,

    },
]