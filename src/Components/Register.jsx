import React from 'react'
import Bg from "../assets/Bg.jpg";
import "./Register.css";
import BgImage from '../assets/Bg2.jpg';
import Navbar from './Navbar';
import { useForm } from 'react-hook-form';
const Register = () => {
    const {register, handleSubmit, watch, formState:{errors}}=useForm();
    const password = watch("password");
    const onSubmit=(data)=>
    {
            console.log(data)
    }
 
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        
       <div className="reg-bg w-screen h-screen">

      
    </div>
         <div className='border absolute border-gray-400 rounded-md px-4 w-[250px] h-[270px] m-2 p-6 gap-3 max-w-sm  bg-white shadow-md user-auth container-fluid'>
        <div className='w-full px-2 h-[23px] text-blue-500 '>  
                 <h4>Register</h4>
            </div>
           <div>
            <input {...register("Username",{
                required:"Username is required",
                maxLength:{
                    value:20,
                    message:"Username Should be less than 20 characters"
                },
                validate:(value)=>{
                    if(value.length<2)
                    {
                        return "Username should have more than 2 characters"
                    }
                    
                    return true;
                    
                }
            })} type="text" placeholder='Username'  className="w-full px-4 h-[23px] border border-gray-400  rounded-sm placeholder-gray-500 placeholder:text-xs" />
            {errors.Username && (<p className='error'>{errors.Username?.message}</p>)}
           </div>
           <div>
             <input {...register("password",{
                required:"Password is Mandatory",
                minLength:{
                    value:6,
                    message:"Password must conatain 6 characters"
                },
                 validate: (value) => {
                if (!/[A-Z]/.test(value))
                  return "Password must contain at least one uppercase letter";
                if (!/[0-9]/.test(value))
                  return "Password must contain at least one number";
                if (!/[!@#$%^&*]/.test(value))
                  return "Password must contain at least one special character";
                return true;
              }
             })} type="password" placeholder='Password'  className="w-full px-4 h-[23px] border border-gray-400 px-2 rounded-sm placeholder-gray-500 placeholder:text-xs" />
             {errors.password && (<p className='error'>{errors.password?.message}</p>)}
             <div>
                <span className='text-[0.5rem] mt-[2px] block'>Password must be atleast 6 character length</span>
            </div>
           </div>
           <div>
            <input {...register("confirmPassword",{
                required:"Confirm Password is required",
                validate:(value)=> value===password || "Password dont match",
            })} type="password" placeholder='Confirm Password' className="w-full px-4 h-[23px] border border-gray-400 px-2 rounded-sm placeholder-gray-500 placeholder:text-xs" />
            {
                errors.confirmPassword && <p className='error'>{errors.confirmPassword.message}</p>
            }
            
           </div>
           <div className='w-full px-4 h-[23px] border border-gray-400 px-2 rounded-sm bg-blue-400 placeholder:text-xs text-center text-white'>
              <button type='submit'>Regsiter</button>
           </div>
           <div className='text-[0.6rem] w-full px-4'>
            <span>Already have an account?</span>
            <a href="/login" className="no-underline text-blue-600 hover:text-blue-800 text-blue-500">Login here</a>
           </div>
         </div>
         
    </form>
  )
}

export default Register;