import React, { useState } from 'react';
import Button from './Button';

export default function AddContactForm({ onSubmit }) {
    const [phone, setPhone] = useState(0)
    const [name, setName] = useState('')

    const handleNameChange = (event) => {
        setName(event.target.value)
    };

    const handlePhoneChange = (event) => {
        setPhone(event.target.value)
    };

    const handleAddContact = () => {
        onSubmit(name, phone)
    }

    return (
        <div>
            <div className='flex gap-x-4'>
                <div>
                    <div>Name</div>
                    <input onChange={handleNameChange} className='border' type='text' placeholder='Name' />
                </div>

                <div>
                    <div>Phone</div>
                    <input onChange={handlePhoneChange} className='border' type='text' placeholder='Contact' />
                </div>

                <Button onPress={handleAddContact}>Add Contact +</Button>
            </div>
        </div>
    );
}
