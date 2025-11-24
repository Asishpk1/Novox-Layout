import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {

    const[loginDetails,setLoginDetails] = useState({email:"",password:""})
    console.log(loginDetails);

    const navigate = useNavigate()

    const Login = () =>{
        const {email,password} = loginDetails

        if(email && password){
            if(email == "novox@gmail.com" && password == "novox"){
                toast.success(`Welcome Novox`)
                setTimeout(() => {
                    navigate('/dashboard')
                }, 2000);
            }
            else{
                toast.error("Invalid Email or Password")
            }
        }
        else{
            toast.warning("Enter all Fields")
        }
    }
    
  return (
    <>
    <div className='d-flex justify-content-center align-items-center' style={{height:'100vh'}}>
        <div style={{width:'30%'}} className='breadcrumb p-5 login d-flex flex-column'>
            <h6><i className="fa-brands fa-square-gitlab"></i> Novox EdTech</h6>
            <h2 className='fw-bold'>Sign In to continue</h2>
            <input value={loginDetails.email} onChange={(e)=>setLoginDetails({...loginDetails,email:e.target.value})} type='email' className='form-control my-3 rounded-5' placeholder='Enter Email' />
            <input value={loginDetails.password} onChange={(e)=>setLoginDetails({...loginDetails,password:e.target.value})} type='password' className='form-control mb-5 rounded-5' placeholder='Enter Password' />
            <button className='btn w-100 btn-outline-primary' onClick={Login}>Sign In</button>
        </div>
    </div>
    </>
  )
}

export default Login