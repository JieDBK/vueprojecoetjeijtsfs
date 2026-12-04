import type { Request, Response } from "express";
import { hashPassword, comparePasswords } from "../../utils/password.js";
import { User } from "../../models/User.js";
import { AppDataSource } from "../../data-source.js";
import jwt from "jsonwebtoken";
import { validateCreateUser, validateLoginUser, type CreateUserDto, type UserResponseDto } from "../../dtos/user.dto.js";

const userRepository = AppDataSource.getRepository(User);

async function loginUser(req: Request, res: Response) {
  const email = req.body.email;
  const plaintextPassword = req.body.password;
  const validation = validateLoginUser(req.body)

  if (!validation.isValid)
  {
    return res.status(401).json({message: validation.errors})
  }
  const user = await userRepository.findOneBy({ email: email });

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const passwordsMatch = await comparePasswords(plaintextPassword, user.password_hash);

  if (!passwordsMatch) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  // TODO: Generate the JWT and send it back
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET as string,
    { expiresIn: "1h" },
  );

    const response: UserResponseDto = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role

  }
  res.json({ token, user: response });
}

async function createNewUser(req: Request, res: Response) {
  const validation = validateCreateUser(req.body);
  if (!validation.isValid) {
    return res.status(400).json({ errors: validation.errors });
  }
  const dto: CreateUserDto = req.body;
  const user: User = userRepository.create({
    name: dto.name,
    email: dto.email,
    password_hash: await hashPassword(dto.password),
    role: "user",
  });


    const response: UserResponseDto = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };
  res.status(201).json(response);
}

export { loginUser, createNewUser };
