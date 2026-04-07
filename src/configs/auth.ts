import { env } from "../env"
//o segredo é guardado e recuperado de uma variável de ambiente (.env), 
// para evitar que seja exposto no código-fonte
export const authConfig = {
  jwt: {
    secret: env.JWT_SECRET,
    expiresIn: "1d"
  }
}