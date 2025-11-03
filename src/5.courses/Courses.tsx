
import '../5.courses/courses.css'
interface CoursesProps {
  preagraf: string;
  description: string;
}
export default function Courses({preagraf, description}: CoursesProps) {
  return (
    <section id='courses' className='mt-[50px]  '>
         <div className="container  p-[100px] pr-[200px]  pt-[20px] ">
            <span className='text-blue-500 text-[17px] font-[600] mb-[5px] inline-block'>Practice Advice</span>
            <h2 className='text-[35px] font-[700] text-gray-800'>{preagraf}</h2>
            <p className='mt-[10px] text-[15px]'>{description}</p>
         </div>
        
           
                  
    </section>
  )
}
