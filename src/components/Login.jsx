import React from 'react'
import { useState } from 'react'
import { Button, Form, FormGroup, Input } from 'reactstrap'

export const Login = ({setIsLoggedIn}) => {
    const [username, setUsername] = useState('')
    const [pw, setPw] = useState('')

    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(username, pw);
        import.meta.env.VITE_USERNAME== username && import.meta.env.VITE_PW==pw?setIsLoggedIn(true):setIsLoggedIn(false)
    }

    return (
        <Form className="shadow p-3 rounded" style={{maxWidth:"600px", justifySelf:"center", justifyItems:"center"}}>
            <h3>My Todos</h3>
            <FormGroup>
                <Input placeholder="Username" type="text" value={username}
                    onChange={(e)=>setUsername(e.target.value)}/>
            </FormGroup>
            {' '}
            <FormGroup>
                <Input placeholder="Password" type="password" value={pw}
                    onChange={(e)=>setPw(e.target.value)}/>
            </FormGroup>
            {' '}
            <Button onClick={handleSubmit} style={{width:"207px", textAlign:"center"}} color='primary'>Bejelentkezés</Button>
        </Form>
    )
}
