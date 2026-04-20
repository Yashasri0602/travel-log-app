import React from "react";
import { useState } from "react";
import {useForm} from 'react-hook-form' 
import { createLogEntry } from "./API";
import './index.css'

const PlaceEntryForm = ({location, onClose}) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('')
    const {register, handleSubmit} = useForm();

    const formSubmitted = async (data) => {
        try{
            setLoading(true)
            data.latitude = location.latitude;
            data.longitude = location.longitude
            const created = await createLogEntry(data);
            console.log(created)
            onClose()
        }catch(error){
            console.log(error)
            setError(error.message)
        }
    }

    return(
        <>
            <form onSubmit={handleSubmit(formSubmitted)} className="entry-form">
                {error ? <h3>{error}</h3> : null}
                <label htmlFor="title">Title</label>
                <input {...register('title')} type="text" />

                <label htmlFor="comments">Comments</label>
                <textarea {...register('comments')} rows={3} ></textarea>

                <label htmlFor="description">Description</label>
                <textarea {...register('description')} rows={3} ></textarea>
                
                <label htmlFor="image">Image</label>
                <input {...register('image')} />

                <label htmlFor="visitDate">Visit Date</label>
                <input {...register('visitDate')} type="date" required />

                <label htmlFor="rating">Rating</label>
                <input {...register('rating')} type="number" min="1" max="5" />

                <button type="submit" disabled={loading}>{loading ? 'Loading..' : 'Create Entry'}</button>
            </form>
        </>
    )
}

export default PlaceEntryForm