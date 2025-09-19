import Form from 'react-bootstrap/Form';
import { useEffect, useState } from "react"
import Button from './Button';
import { auth, db } from '../firebaseInit'
import { addDoc, collection } from "firebase/firestore"

function PostBox({ visible }) {
    if (!visible) return null;

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const user = auth.currentUser
            if (!user) {
                alert("You must be logged in to post a recipe")
                return
            }

            await addDoc(collection(db, "recipes"), {
                Title: title,
                Description: description,
                Email: user.email,
                PostedAt: new Date()
            })

            setTitle("")
            setDescription("")
            alert("Recipe posted successfully! ✅")
        } catch (error) {
            console.error("Error posting recipe: ", error)
            alert("Error posting recipe: ", error)
        }
    }
    
    return (
        <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="recipeTitle">
                <Form.Label className="">Recipe Title</Form.Label>
                <Form.Control type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter recipe title" required/>
            </Form.Group>
            <Form.Group className="mb-3" controlId="recipeDescription">
                <Form.Label>Enter your full recipe</Form.Label>
                <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter the steps for your recipe..." required />
            </Form.Group>
            <Button type="submit" variant="primary" label="Submit recipe"/>
        </Form>
    )
}

export default PostBox 