import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify';
import { BsHeart } from "react-icons/bs";

export default function FormHW() {
      const { register, handleSubmit, formState: { errors }, getValues } = useForm();
    
      const onSub = (data) => {
        delete data.phone2
        console.log(data);
        toast.success("Registration successful.", {
            autoClose: 2000
        });
      }
  return (
    <div className='container'>
      <h1>Form homework</h1>
      <form onSubmit={handleSubmit(onSub)} className='col-md-6'>
        <label>Name:</label>
        <input {...register("user",{required:true,pattern: /^[A-Za-z]{2,}$/})} type="text" className='form-control'/>
        {errors.user && <small className='text-danger'>* Invalid name. The name must be at least 2 characters long and contain only English letters.</small>}
        <br />
        
        <label>Phone:</label> 
        <input {...register("phone",{required:true,pattern:/^(05[0-9.,-]{8}|\+9725[0-9.,-]{8})$/})} type="tel" className='form-control' />
        <small>* The phone number must be a valid Israeli phone number.</small><BsHeart />
        <br />
        {errors.phone && <small className='text-danger'>* Enter valid number (min 9 chars)</small>}
        <br />

        <label>Phone again:</label>
        <input {...register("phone2",{required:true,validate:(value) => value == getValues("phone")})} type="tel" className='form-control' />
        {errors.phone2 && <small className='text-danger'>* Phone not match</small>}
        <br />
        
        <label>Email:</label>
        <input {...register("email",{required:true,pattern:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i})} type="email" className='form-control'/>
        {errors.email && <small className='text-danger'>* Email not valid</small>}
        <br />
        
        <label>Choose cake:</label>
        <select {...register("cake",{required:true,minLength:2})} className='form-select'>
          <option value="">Choose a cake...</option>
          <option value="vanila">Vanila cake</option>
          <option value="choclate">Choclate cake</option>
          <option value="lemon">Lemon cake</option>
        </select>
        {errors.cake && <small className='text-danger'>* Choose a cake</small>}
        <br />

        <button className='btn btn-dark mt-4'>submit</button>
      </form>
    </div>
  )
}
