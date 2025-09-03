import React, { useState } from 'react'

interface State{
    name:string,
    email:string,
}
export default function B2_UserProfile() {
    const [user, setUser] = useState<State>({name:"", email:""})
    const [submit, setSubmit] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setUser((pre) => ({
            ...pre,
            [name]: value,
        }))
    }
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmit(true);
    }
  return (
    <div>
        <h2>Thông tin người dùng</h2>
        <form action="">
            <input placeholder='Nhập name' name='name' value={user.name} type="name" onChange={handleChange} /> <br />
            <input placeholder='Nhập email' name='email' value={user.email} type="text" onChange={handleChange} /> <br />
            <button type='submit' onClick={handleSubmit}>Submit</button>
        </form>
        {submit && (
                <div>
                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>
                </div>  
            )
        }
    </div>
  )
}
