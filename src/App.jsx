// import './App.css'
import Logo from './components/Logo';
import AddContactForm from './components/AddContactForm';
import { useState } from 'react';
import Button from './components/Button';

const initialContacts = [
  { name: 'Yaya', phone: '6737363764', id: 1 },
  { name: 'Brian', phone: '2827383383', id: 2 },
  { name: 'Celia', phone: '2827383784', id: 3 },
  { name: 'Kurdia', phone: '288283378', id: 4 },
]

function App() {
  const [contactList, setContactList] = useState(initialContacts)
  const [query, setQuery] = useState('')

  const submit = (name, phone) => {
    const newContact = { name: name, phone: phone, id: Date.now() }
    const newContactList = [newContact, ...contactList]
    setContactList(newContactList)
  }

  const filteredContact = contactList.filter((contact) => {
    return contact.name.toLowerCase().includes(query)
  })

  const deleteContact = (id) => {
    const newArray = contactList.filter((contact) => {
      return contact.id !== id
    })
    setContactList(newArray)
  }

  const handleSearch = (event) => {
    const value = event.target.value.toLowerCase()
    setQuery(value)
  }

  return (
    <div className='p-10'>
      <Logo />
      <AddContactForm onSubmit={submit} />

      <input type="text" onChange={handleSearch} placeholder='Search' className='border w-full my-4' />

      {filteredContact.map((contact, index) => {
        return (
          <div key={index} className='border-b flex'>
            <div>{contact.name}</div>
            <div>{contact.phone}</div>
            <div className='ml-auto'>
              <Button onPress={() => deleteContact(contact.id)} >Delete</Button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default App
