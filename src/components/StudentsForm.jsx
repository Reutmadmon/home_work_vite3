import { useContext, useRef } from 'react'
import { AppContext } from '../context/AppContext';

export default function StudentsForm() {
    const {addNewStudent,resetStudents} = useContext(AppContext)

    const nameRef = useRef();
    const scoreRef = useRef();

    const onSub = (e) => {
    e.preventDefault();
    const newStudent = {
        name:nameRef.current.value,
        score:scoreRef.current.value,
        id:Date.now()
    }
    nameRef.current.value = "";
    scoreRef.current.value = "";
    addNewStudent(newStudent)
    console.log(newStudent)
    }
  
    return (
      <div>
        <h2>Add new task form:</h2>
        <form onSubmit={onSub} className='col-md-6'>
          <label>Name:</label>
          <input ref={nameRef} type="text" className='form-control' />
          <label>Score:</label>
          <input ref={scoreRef} min="0" max="100" type="number" className='form-control' />
          <div className='mt-3'>
            <button className='btn btn-info'>Add </button>
            <button onClick={resetStudents} type="button" className='btn btn-danger ms-2'>Reset </button>
          </div>
        </form>
      </div>
    )
}
