'use client'
import { useUser } from "../stores/user/user"
import { useState } from "react"
import axios from "axios"

export default function UserPage() {
  const { users, increaseUsers } = useUser()
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await axios.post('/api/user', { name, password });

      if (response.status === 200) {
        increaseUsers()
        setName('')
        setPassword('')
        alert('Sign-up successful!')
      }
    } catch (error) {
      console.error('Sign-up failed:', error)
      alert('Sign-up failed.')
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Users: {users}</h1>
      <form onSubmit={handleSubmit}>
        <h2>Sign Up</h2>
        <div>
          <label htmlFor="name">Name: </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ marginBottom: 10 }}
          />
        </div>
        <div>
          <label htmlFor="password">Password: </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ marginBottom: 10 }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#4caf50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Sign Up
        </button>
      </form>
    </div>
  )
}