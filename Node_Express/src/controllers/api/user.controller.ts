import type { Request, Response } from 'express';

import { User } from '../../models/User.js'; 
import { AppDataSource } from '../../data-source.js';
import { requireAdmin, requireSelectedUser } from '../../middleware/auth.middleware.js';

const userRepository = AppDataSource.getRepository(User)

async function getAllUsers(req:Request, res:Response) {
    const allMembers = await userRepository.find();
    res.json(allMembers);
}

async function getUser(req:Request, res:Response)
{
    const paramID = Number(req.params.id)
    const user = await userRepository.findOne({where: {id: paramID}})

    if (!user) {
        res.status(404).json({message: "Member not found"})
        return
    }

    res.json(user)
}

async function deleteUser(req:Request, res:Response)
{
    const userId = Number(req.params.id)

    await userRepository.delete({id: userId})
    res.status(204)
    //Route: DELETE /api/users/:id

}

export {getAllUsers, getUser}