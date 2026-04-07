import { PrismaClient } from "@prisma/client"

//Cria o arquivo de conexão com o banco de dados e exporta a instância do Prisma Client para ser utilizada em toda a aplicação.
export const prisma = new PrismaClient({
  //Define o log de queries do Prisma, para facilitar o desenvolvimento. Em produção, desabilitamos para melhorar a performance.
  log: process.env.NODE_ENV === "production" ? [] : ["query"]
})

//Não é preciso exportar pois a instância do Prisma Client já é exportada diretamente. O arquivo src/database/prisma.ts é responsável por criar e configurar a conexão com o banco de dados usando o Prisma Client, e essa instância é importada e utilizada em outros arquivos da aplicação, como em src/controllers/users-controller.ts.