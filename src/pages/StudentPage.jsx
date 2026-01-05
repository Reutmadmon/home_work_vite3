import StudentsList from '../components/StudentsList'
import StudentsForm from '../components/StudentsForm'


export default function StudentPage() {

  return (
    <div className='container'>
      <StudentsForm/>
      <StudentsList/>
    </div>
  )
}
