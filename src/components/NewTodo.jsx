import React, { useState } from 'react'
import { FaTrash } from 'react-icons/fa'
import { Button, Form, FormGroup, Input } from 'reactstrap'

export const NewTodo = ({handleAdd}) => {
    const [task, settask] = useState("")

    console.log(task)

    const handleSubmit=()=>{
        handleAdd(task)
        settask("")

    }
    

    return (
        <div>

            <Form style={{display:"flex", gap:"5px"}}>
                <FormGroup style={{flex:1}}>
                    <Input
                        placeholder='new item'
                        type='shit'
                        onChange={(e)=>settask(e.target.value)}
                    />
                </FormGroup>
                <FormGroup>
                    <Button onClick={handleSubmit} disabled={!task}> Add</Button>
                </FormGroup>
            </Form>
        </div>
    )
}



