import {Request, Response} from "express"
import { prisma } from "@/database/prisma"
import { AppError } from "@/utils/AppError"
import { z } from "zod"
import { hash } from "bcrypt"


class UsersController {
  async create(request:Request, response:Response){
    const bodySchema = z.object({
      name: z.string().trim().min(2),
      email: z.string().email(),
      password: z.string().min(6)
    })

    const {name, email, password} = bodySchema.parse(request.body)

    const userWithSameEmail = await prisma.user.findFirst({where: {email}})

    if(userWithSameEmail){
      throw new AppError("Email already in use")
    }

    const hashedPassword = await hash(password, 8)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    })

    //Removemos a senha do objeto de usuário antes de enviá-lo na resposta, 
    // para garantir que a senha não seja exposta.
    const {password: _, ...userWithoutPassword} = user

    return response.status(201).json(userWithoutPassword)
  }
}

export {UsersController}