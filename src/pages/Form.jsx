import axios from 'axios';
import React from 'react'
import { useForm } from "react-hook-form"
import { apiurl } from '../api/url';
import "../styles/style.css"


const url = apiurl
const Form = () => {

    const form = useForm();
    const { register, handleSubmit, formState } = form;
    const { errors } = formState;

    const submitHandler = (data) => {
        console.log("Form submitted", data);
        axios.post(url, data)
            .then((res) => {
                console.log("Response:", res);
            })
            .catch((err) => {
                console.log(err);
            })
    }

    return (
        <>
        <div className="form-container">
            <div className="form">
                 <h2>Todo-List</h2>
                    
             <form onSubmit={handleSubmit(submitHandler)}>
                <label htmlFor="title">Title: </label>
                <input
                    type="text"
                    id='title'
                    {...register("title", {
                        required: {
                            value: true,
                            message: "*title is required"
                        },
                        minLength: {
                            value: 3,
                            message: "*minimum length 4"
                        }
                    })

                    }

                />
                <p className='text-danger'>{errors.title?.message}</p>
                <br />

                <label htmlFor="desc">Description:</label>
                <input type="text"
                    id='desc'
                    {...register("desc", {
                        required: {
                            value: true,
                            message: "*description is required"
                        },
                        minLength: {
                            value: 3,
                            message: "*minimum length 6 "

                        }
                    })

                    }

                />
                <p className='text-danger'>{errors.desc?.message}</p>
                <br />
                <label htmlFor="duration">Duration:</label>
                <input
                    type="text"
                    id='description'
                    {...register("duration", {
                        required: {
                            value: true,
                            message: "*duration is required"
                        },
                        minLength: {
                            value: 3,
                            message: "*minimum length 3"
                        }
                    })}
                />
                <p className='text-danger'>{errors.duration?.message}</p>
                <input type="submit" className='btn btn-dark'/>

            </form>

            </div>
        

        </div>
           
        </>
    )
}

export default Form