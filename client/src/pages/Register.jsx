import React, { useState } from 'react'
import { useAppContext } from '../context/Appcontext'
import toast from 'react-hot-toast'

const Register = () => {
  const { axios, navigate, setUser, fetchIsAdmin, fetchFavoriteMovies } = useAppContext()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post('/api/auth/register', { name, email, password })
      if (data.success) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        setUser(data.user)
        fetchIsAdmin()
        fetchFavoriteMovies()
        navigate('/')
      } else {
        toast.error(data.message || 'Registration failed')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center'>
      <form onSubmit={submit} className='w-80 bg-gray-800 p-6 rounded-md'>
        <h1 className='text-xl mb-4'>Register</h1>
        <input className='w-full mb-3 p-2 rounded' placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)} />
        <input className='w-full mb-3 p-2 rounded' placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className='w-full mb-4 p-2 rounded' placeholder='Password' type='password' value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className='w-full bg-primary p-2 rounded'>Register</button>
        <div className='mt-3 text-sm'>
          <span onClick={()=>navigate('/login')} className='text-primary cursor-pointer'>Already have an account?</span>
        </div>
      </form>
    </div>
  )
}

export default Register