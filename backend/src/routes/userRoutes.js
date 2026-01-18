import express from 'express'
import { createUser, deleteUser, getAll, updateUser } from '../controller/userController.js';

const router = express.Router()

router.post('/users', createUser)
router.get('/getAll', getAll)
router.put('/users/:id', updateUser)
router.delete('/users/:id', deleteUser)

export default router;