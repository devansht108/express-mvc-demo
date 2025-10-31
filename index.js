import express from 'express';
import { getAllUsers } from './controller/userController.js';

const app = express();
const PORT = 3200;

app.use(express.json());

app.get('/users', getAllUsers );

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}. Access the API at http://localhost:${PORT}/users`);
});
