import { useState } from 'react'
import './App.css'
import CourseCard from './components/CourseCard'

function App() {
  
  const[courses, setCourses] = useState([
    { courseName: "React", enrolled: false},
    {courseName: "Python", enrolled: false}
  ]);

  const toggleEnroll = (index) => {
    const updatedCourses = [...courses];
    updatedCourses[index].enrolled = !updatedCourses[index].enrolled;
    setCourses(updatedCourses);
  };

  return (
    <>
    { courses.map((course, index) => (
        <CourseCard  key={index} course= {course}  toggleEnroll= {() => toggleEnroll(index)}/>
    ))}
      
    </>
  )
}

export default App
