import type { Request, Response } from 'express';

import { User } from '../../models/User.js';
import { AppDataSource } from '../../data-source.js';
import { requireAdmin, requireSelectedUser } from '../../middleware/auth.middleware.js';
import { hashPassword } from '../../utils/password.js';
import { validateCreateUser, type UpdateUserDto } from '../../dtos/user.dto.js';

const userRepository = AppDataSource.getRepository(User)

async function getAllUsers(req: Request, res: Response) {
    const allMembers = await userRepository.find();
    res.json(allMembers);
}

async function getUser(req: Request, res: Response) {
    const paramID = Number(req.params.id)
    const user = await userRepository.findOne({ where: { id: paramID } })

    if (!user) {
        res.status(404).json({ message: "Member not found" })
        return
    }

    res.json(user)
}

async function deleteUser(req: Request, res: Response) {
    const userId = Number(req.params.id)

    await userRepository.delete({ id: userId })
    res.status(204)
    //Route: DELETE /api/users/:id

}

async function updateUser(req: Request, res: Response) {
    const paramId = Number(req.params.id);
    const user = await userRepository.findOne({
        where: { id: paramId },
    });

    if (!user) {
        res.status(404).json("User not found")
        return
    }
    const dto: UpdateUserDto = {
        name: user.name,
        email: user.email
    }

    const validation = validateCreateUser(dto)
    if (!validation.isValid)
    {
        return res.status(400).json({ errors: validation.errors });
    }

    await userRepository.save(user)
    return res.status(200).json(user)
}
export { getAllUsers, getUser, deleteUser, updateUser}