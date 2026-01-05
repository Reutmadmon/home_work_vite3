import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import StudentsItem from './StudentsItem';

export default function StudentsList() {
    const {studentsAr} = useContext(AppContext);

    return (
        <div className='mt-4'>
            {studentsAr.map(item => {
                return(
                    <StudentsItem key={item.id} item={item}/>
                )
            })}
                
        </div>
    )
}
