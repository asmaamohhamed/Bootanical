import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";
import { useForm } from 'react-hook-form'
import { registerSchema } from '../validations/registerValidatin';
import { FormControl, FormControlLabel, FormHelperText, FormLabel, IconButton, InputAdornment, Radio, RadioGroup, TextField } from '@mui/material'
import {zodResolver} from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom';

export default function Register() {

  const [ isvisible , setisVisible ] = useState(false)
  const [ isvisible2 , setisVisible2 ] = useState(false)
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors , isValid , isDirty } } = useForm({
    resolver : zodResolver(registerSchema)
  });
  const formSubmitHandler = (data)=>{
     const userData = {
    firstName: data.firstName,
    lastName: data.lastName,
    phone: data.phone,
    email: data.email,
    password: data.password,
    gender: data.gender
  }
    localStorage.setItem("user", JSON.stringify(userData))

    navigate("/login")
  }

  return (
    <div className='mt-10'>
            <form onSubmit={ handleSubmit( formSubmitHandler ) } className='bg-gray-100 shadow border mx-auto lg:w-[70%] rounded p-10'>
    
    
              <p className='text-blue-800 font-bold text-lg'> Welcome User ... Enter Your Data : </p>
    
              <TextField
                error={ errors.firstName}
                helperText={ errors.firstName?.message }
                { ...register('firstName') }
                type= 'text'
                label='First Name'
                fullWidth
                sx={{ marginTop:'20px' }}
              />
    
              <TextField
                error={ errors.lastName }
                helperText={ errors.lastName?.message }
                {...register('lastName')}
                type= 'text'
                label='Last Name'
                fullWidth
                sx={{ marginTop:'20px' }}
              />
    
              <TextField
                error={errors.phone }
                helperText={errors.phone?.message}
                {...register('phone')}
                type= 'number'
                label='Phone-number'
                fullWidth
                sx={{ marginTop:'20px' }}
              />
    
              <TextField
                error={errors.email}
                helperText={errors.email?.message}
                { ...register('email') }
                type= 'email'
                label='Email'
                fullWidth
                sx={{ marginTop:'20px' }}
              />
    
              <TextField
                error={errors.password}
                helperText={ errors.password?.message }
                {...register('password')}
                type= { isvisible ? 'text' : 'password' }
                label='Password'
                fullWidth
                sx={{ marginTop:'20px' }}
                InputProps={{
                  endAdornment : (
                    <InputAdornment position='end' >
                      <IconButton onClick={ ()=> setisVisible( !isvisible ) }>
                        { isvisible ? <FaEye/> : <LuEyeClosed/> }
                      </IconButton>
                    </InputAdornment>
                  )
                }}
    
              />
    
              <TextField
                error={errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
                { ...register('confirmPassword') }
                type= { isvisible2 ? 'text' : 'password' }
                label='confirmPassword'
                fullWidth
                sx={{ marginTop:'20px' }}
                InputProps={{
                  endAdornment : (
                    <InputAdornment position='end' >
                      <IconButton onClick={ ()=> setisVisible2( !isvisible2 ) }>
                        { isvisible2 ? <FaEye/> : <LuEyeClosed/> }
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
    
    
    
     <FormControl sx={{marginY :'20px'}} error={errors.gender} >
          <FormLabel >Gender</FormLabel>
          <FormHelperText>
              { errors.gender?.message }
          </FormHelperText>
          <RadioGroup>
            <FormControlLabel className='text-zinc-950'  {...register('gender')} value="female" control={<Radio />} label="Female"/>
            <FormControlLabel className='text-zinc-950' {...register('gender')} value="male" control={<Radio />} label="Male" />
          </RadioGroup>
      </FormControl>
    
               
    
              <button
                disabled ={!isValid || !isDirty }
                className='py-3 px-5 bg-black text-white w-max mx-auto disabled:cursor-not-allowed disabled:opacity-50 rounded cursor-pointer block mt-5'
                > 
                  Submit
                </button>
            </form>
          </div>
  )
}
