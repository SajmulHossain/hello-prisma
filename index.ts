import { PrismaClient } from "./generated/prisma";

const prisma = new PrismaClient();

async function main() {
  const result = await prisma.user.create({
    data: {
      name: "Sajmul Hossain",
      email: "sajmulhossain@gmail.com",
    },
  });

  console.log(result);
}

main();
