import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/Appcontext'
import { assets } from '../assets/assets'
import { dummyBookingData } from '../assets/assets'
import { dateFormat } from '../lib/dateFormat'
import toast from 'react-hot-toast'

const Profile = () => {
  const { axios, getToken, user, image_base_url, logout, setUser } = useAppContext()
  const [profile, setProfile] = useState({ name: '', email: '', image: '' })
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [nameInput, setNameInput] = useState('')
  const [imageInput, setImageInput] = useState('')
  const [pwd, setPwd] = useState({ current: '', next: '' })
  const [tab, setTab] = useState('overview')

  const currency = import.meta.env.VITE_CURRENCY

  const loadProfile = async () => {
    try {
      const { data } = await axios.get('/api/user/profile', {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })
      if (data.success) {
        setProfile(data.user)
        setNameInput(data.user.name || '')
        setImageInput(data.user.image || '')
        const merged = { ...(user || {}), ...data.user }
        localStorage.setItem('user', JSON.stringify(merged))
        setUser(merged)
      }
    } catch (_) {
      try {
        const fallback = user || JSON.parse(localStorage.getItem('user') || '{}')
        if (fallback && (fallback.name || fallback.email)) {
          const p = { name: fallback.name || '', email: fallback.email || '', image: fallback.image || '' }
          setProfile(p)
          setNameInput(p.name)
          setImageInput(p.image)
        }
      } catch (_) {}
    }
  }

  const loadBookings = async () => {
    try {
      const { data } = await axios.get('/api/user/bookings', {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })
      if (data.success) setBookings(data.bookings)
      else setBookings(dummyBookingData)
    } catch (_) {
      setBookings(dummyBookingData)
    } finally {
      setLoading(false)
    }
  }

  const saveProfile = async () => {
    try {
      const { data } = await axios.post('/api/user/update-profile', { name: nameInput, image: imageInput }, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })
      if (data.success) {
        setProfile(data.user)
        const merged = { ...(user || {}), ...data.user }
        localStorage.setItem('user', JSON.stringify(merged))
        setUser(merged)
        toast.success('Profile updated')
      } else {
        toast.error(data.message || 'Unable to update profile')
      }
    } catch (_) {
      toast.error('Unable to update profile')
    }
  }

  const changePassword = async () => {
    try {
      const { data } = await axios.post('/api/user/change-password', { currentPassword: pwd.current, newPassword: pwd.next }, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })
      if (data.success) {
        setPwd({ current: '', next: '' })
        toast.success('Password updated')
      } else {
        toast.error(data.message)
      }
    } catch (e) {
      toast.error('Unable to update password')
    }
  }

  useEffect(() => {
    loadProfile()
    loadBookings()
  }, [])

  const avatar = (profile.image || assets.profile)

  const MAX_IMAGE_BYTES = 2 * 1024 * 1024
  const onFileSelect = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > MAX_IMAGE_BYTES) {
      const img = new Image()
      const fr = new FileReader()
      fr.onload = () => {
        img.onload = () => {
          const maxSide = 512
          let w = img.width
          let h = img.height
          const scale = Math.min(maxSide / w, maxSide / h, 1)
          w = Math.floor(w * scale)
          h = Math.floor(h * scale)
          const c = document.createElement('canvas')
          c.width = w
          c.height = h
          const ctx = c.getContext('2d')
          ctx.drawImage(img, 0, 0, w, h)
          const dataUrl = c.toDataURL('image/jpeg', 0.8)
          const size = Math.ceil((dataUrl.length * 3) / 4) - (dataUrl.split(',')[0].length + 1)
          if (size > MAX_IMAGE_BYTES) {
            toast.error('Image too large. Max 2MB')
          } else {
            setImageInput(dataUrl)
            toast.success('Image ready to save')
          }
        }
        img.src = fr.result
      }
      fr.readAsDataURL(file)
      return
    }
    const reader = new FileReader()
    reader.onloadend = () => {
      const base64 = reader.result
      if (typeof base64 === 'string') setImageInput(base64)
      toast.success('Image ready to save')
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className='px-6 md:px-16 lg:px-36 mt-30'>
      <div className='max-w-6xl mx-auto'>
        <div className='bg-primary/10 border border-primary/20 rounded-lg p-6 flex items-center gap-4'>
          <img src={avatar} alt='avatar' className='h-20 w-20 rounded-full object-cover' />
          <div>
            <p className='text-2xl font-semibold'>{profile.name || 'User'}</p>
            <p className='text-gray-400'>{profile.email || ''}</p>
          </div>
          <div className='ml-auto flex items-center gap-3'>
            <button onClick={() => setTab('overview')} className={`px-4 py-2 rounded ${tab==='overview'?'bg-primary':'bg-gray-800'}`}>Overview</button>
            <button onClick={() => setTab('account')} className={`px-4 py-2 rounded ${tab==='account'?'bg-primary':'bg-gray-800'}`}>Account</button>
            <button onClick={() => setTab('security')} className={`px-4 py-2 rounded ${tab==='security'?'bg-primary':'bg-gray-800'}`}>Security</button>
            <button onClick={() => setTab('bookings')} className={`px-4 py-2 rounded ${tab==='bookings'?'bg-primary':'bg-gray-800'}`}>Bookings</button>
          </div>
        </div>

        {tab === 'overview' && (
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-6'>
            <div className='bg-primary/10 border border-primary/20 rounded-lg p-4'>
              <p className='text-sm text-gray-400'>Name</p>
              <p className='text-lg font-semibold'>{profile.name}</p>
            </div>
            <div className='bg-primary/10 border border-primary/20 rounded-lg p-4'>
              <p className='text-sm text-gray-400'>Email</p>
              <p className='text-lg font-semibold'>{profile.email}</p>
            </div>
            <div className='bg-primary/10 border border-primary/20 rounded-lg p-4'>
              <p className='text-sm text-gray-400'>Actions</p>
              <div className='flex gap-2 mt-2'>
                <button onClick={() => setTab('account')} className='px-3 py-1 bg-primary rounded'>Edit Profile</button>
                <button onClick={() => setTab('security')} className='px-3 py-1 bg-gray-800 rounded'>Change Password</button>
                <button onClick={logout} className='px-3 py-1 bg-gray-700 rounded'>Logout</button>
              </div>
            </div>
          </div>
        )}

        {tab === 'account' && (
          <div className='mt-6 bg-primary/10 border border-primary/20 rounded-lg p-6 max-w-xl'>
            <p className='text-lg font-semibold mb-3'>Edit Profile</p>
            <label className='block text-sm mb-1'>Name</label>
            <input value={nameInput} onChange={(e)=>setNameInput(e.target.value)} className='w-full p-2 rounded bg-gray-800' />
            <label className='block text-sm mb-1 mt-3'>Email</label>
            <input value={profile.email || ''} readOnly className='w-full p-2 rounded bg-gray-800 opacity-70 cursor-not-allowed' />
            <label className='block text-sm mb-1 mt-3'>Profile Image (Max 2MB)</label>
            <input type='file' accept='image/*' onChange={onFileSelect} className='w-full p-2 rounded bg-gray-800' />
            <button onClick={saveProfile} className='mt-3 px-4 py-2 bg-primary rounded'>Save Changes</button>
          </div>
        )}

        {tab === 'security' && (
          <div className='mt-6 bg-primary/10 border border-primary/20 rounded-lg p-6 max-w-xl'>
            <p className='text-lg font-semibold mb-3'>Change Password</p>
            <input type='password' placeholder='Current password' value={pwd.current} onChange={(e)=>setPwd({...pwd, current: e.target.value})} className='w-full p-2 rounded bg-gray-800 mb-2' />
            <input type='password' placeholder='New password' value={pwd.next} onChange={(e)=>setPwd({...pwd, next: e.target.value})} className='w-full p-2 rounded bg-gray-800 mb-2' />
            <button onClick={changePassword} className='px-4 py-2 bg-primary rounded'>Update Password</button>
          </div>
        )}

        {tab === 'bookings' && (
          <div className='mt-6'>
            <p className='text-lg font-semibold mb-3'>Your Bookings</p>
            {loading ? (
              <div className='p-6'>Loading...</div>
            ) : (
              bookings.map((item, idx) => (
                <div key={idx} className='flex flex-col md:flex-row justify-between bg-primary/8 border border-primary/20 rounded-lg mt-4 p-2'>
                  <div className='flex flex-col md:flex-row'>
                    <img src={image_base_url + item.show.movie.poster_path} alt='' className='md:max-w-45 aspect-video rounded object-cover' />
                    <div className='flex flex-col p-4'>
                      <p className='text-lg font-semibold'>{item.show.movie.title}</p>
                      <p className='text-gray-400 text-sm mt-auto'>{dateFormat(item.show.showDateTime)}</p>
                    </div>
                  </div>
                  <div className='flex flex-col md:items-end md:text-right justify-between p-4'>
                    <p className='text-2xl font-semibold mb-3'>{currency}{item.amount}</p>
                    <div className='text-sm'>
                      <p><span className='text-gray-400'>Total Tickets:</span> {item.bookedSeats.length}</p>
                      <p><span className='text-gray-400'>Seat Number:</span> {item.bookedSeats.join(', ')}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile