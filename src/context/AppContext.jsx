import { createContext, useState } from "react";
import {sortBy} from "lodash"

export const AppContext = createContext({
  studentsAr:[{name:"",score:"",id:""}],
  addNewStudent:(_newStudent) => {},
  resetStudents:() => {},
  delStudent:(_id) => {},
  
});


export default function AppContextProvider({children}){
  const [studentsAr,setStudentsAr] = useState([
    {name:"hila",score:50,id:1}
  ])

  const addNewStudent = (_newStudent) => {
    let sort_ar = [_newStudent,...studentsAr]
    sort_ar = sortBy(sort_ar,"score")
    setStudentsAr(sort_ar)
  }

  const resetStudents = () => {
    
    if(window.confirm("Reset all students?")){
      setStudentsAr([])
    }
  }
  const delStudent = (_id) => {
    if(window.confirm("Del student?")){
    const filter_ar = studentsAr.filter(item => item.id != _id);
    setStudentsAr(filter_ar)
    }
  }
  const globalVal = {
    studentsAr,addNewStudent,resetStudents,delStudent
  }

  return (
    <AppContext.Provider value={globalVal}>
      {children}
    </AppContext.Provider>
  )
}