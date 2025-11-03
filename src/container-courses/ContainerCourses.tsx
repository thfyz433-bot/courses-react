
import '../container-courses/container.css'
import { CoursesData } from './CoursesData.tsx'
export default function ContainerCourses() {
  return (
    
    <>


<div id='product' className="container5 flex pr-[100px] pb-[100px] pl-[100px] gap-[50px]" >
       {CoursesData.map((courses =>{
        return(
 <div key={courses.id}  className="courses ">
            <span id='sale' className=' relative top-[35px] left-[15px] text-[12px] border-[1px] border-red-600 bg-red-600 p-[7px] pl-[10px] pr-[10px] text-white font-[500] rounded-[20px]'>{courses.sale}</span>
            <img className='w-[350px] object-cover rounded-[10px] ' src={courses.img} alt={courses.department} />
            <div className="content pl-[10px] ">
                <div className="course-field flex justify-between">
                 <p className='text-[14px] mt-[15px] font-[700] text-blue-400'>{courses.department}</p>
                 <p id='star' className='flex mt-[15px] bg-gray-900 text-white p-[10px] pt[7px] pb-[7px] text-[13px] font-[600] rounded-[20px] mr-[7px]'> <span className='mr-[5px] mt-[2px] text-yellow-400'>{courses.star}</span> {courses.reting}</p>
                </div>
                <h3 className='font-[700] text-[17px] mb-[15px] text-gray-950'>{courses.title}</h3>
                <p className='text-[13px] text-gray-600 mb-[10px]'>{courses.description}</p>
                <p className='text-[12px] font-[700] text-gray-600 mb-[10px]'>{courses.sales} {courses.sales1}</p>
                <p className='text-[14px] font-[600] text-gray-600 mb-[20px]'><del >{courses.price}</del> <span className='text-green-500 ml-[3px]'>{courses.dicount}</span></p>
                <div className="course-info flex gap-[50px] ">
                    <p className='flex text-[14px] text-gray-600'> <span className='text-[20px] mr-[3px] text-blue-400'>{courses.alerm}</span> {courses.douration}</p>
                    <p className='flex text-[14px] text-gray-600'> <span className='text-[20px] mr-[3px] text-blue-400'>{courses.open} </span>{courses.lessons}</p>
                </div>
            </div>
                <a href="home" id='right' className='flex mt-[20px] border-[2px] border-blue-400 p-[15px] w-[160px]  rounded-[30px] font-[400] text-blue-400'>{courses.Learn} <span className='text-[20px] mt-[3px] ml-[10px]'>{courses.reght}</span></a>

         </div>


    
)
       }


       ))}
       </div>
    </>    
  )
}

