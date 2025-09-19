import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import { firebaseConfig } from './config.js';
import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to Firebase
const firebaseApp = initializeApp(firebaseConfig);
// Initialize Database from FireBase
const database = getFirestore(firebaseApp);

// Fetch Student Collection from database
async function getAllStudents() {
    try {
        const studentCollection = collection(database, 'Students');
        const studentDocs = await getDocs(studentCollection);
        const studentData = studentDocs.docs.map(doc => (doc.data()));
        return studentData;
    } catch (error) {
        console.error('Error in getAllStudents():', error);
        throw error;
    }
}

app.get('/students', async (req, res) => {
    try {
        const studentData = await getAllStudents();
        res.json(studentData);
    } catch (error) {
        console.error('Error in /students endpoint:', error);
        res.status(500).json({ 
            error: '/students endpoint error',
            message: error.message 
        });
    }
});
  
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
  






