
import Home from '../2.home/Home.tsx'
import '../4.Main/main.css'
import Card from '../3.card/Card.tsx'
import Courses from '../5.courses/Courses.tsx'
import ContainerCourses from '../container-courses/ContainerCourses.tsx'
import StarList from '../stars/StarList.tsx'
import Foter from '../foter/Foter.tsx'

export default function Main() {
  return (
    <div >
        <Home/>
        <Card/>
       <Courses preagraf={'Make online education acessible'} description={'Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptate totam suscipit autem corrupti quidem temporibus repellat expedita voluptates quia?'}>  
       </Courses>
       <ContainerCourses/>
        <Courses preagraf={'Each and every client is important'} description={'Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi voluptate totam suscipit autem corrupti quidem temporibus repellat expedita voluptates quia?'}>  
       </Courses>
       <StarList/>
       <Foter/>
    </div>
  )
}
