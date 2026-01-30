import React from 'react'

function CourseCard({course, toggleEnroll}) {

    

  return (
    <div>
        {/* course name */}
        <h2>{course.courseName}</h2>

        {/* status */}
        <p>status: {course.enrolled? "Enrolled" : "Not Enrolled"}</p>

        {/* Button */}
        <button onClick={toggleEnroll}>
            {course.enrolled ? "unenroll" : "enroll"}
        </button>

    </div>
  )
}

export default CourseCard