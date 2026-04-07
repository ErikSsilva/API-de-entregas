import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";

import { authConfig } from "@/configs/auth";
import { AppError } from "@/utils/AppError";

interface TokenPayload {
  sub: string;
  role: string;
}


//Ensure Authenticated Middleware serve para proteger rotas que necessitam de autenticação. 
// Ele verifica se o token JWT está presente no header da requisição, valida o token e, 
// caso seja válido, permite que a requisição prossiga para a próxima etapa (next). 
// Se o token estiver ausente ou for inválido, ele lança um erro de autenticação.
function ensureAuthenticated(request: Request, response: Response, next: NextFunction) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new AppError("Token is missing", 401);
    }

    const [, token] = authHeader.split(" ");

    // Verifica o token JWT e extrai as informações do payload
    const { role, sub: user_id } = verify(token, authConfig.jwt.secret) as TokenPayload;

    request.user = {
      id: user_id,
      role
    };

    return next()

  } catch (error) {
    throw new AppError("Invalid token", 401)
  }
}

export {ensureAuthenticated}