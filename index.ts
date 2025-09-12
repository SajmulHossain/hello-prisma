import { PrismaClient } from "./generated/prisma";

const prisma = new PrismaClient();

async function main() {
  //   const result = await prisma.user.create({
  //     data: {
  //       name: "Sajmul Hossain",
  //       email: "sajmulhossain@gmail.com",
  //     },
  //   });

  //   console.log(result);

  //   const users = await prisma.user.findMany({
  //     where: {
  //       // id: 2,
  //       name: "Sajmul",
  //     },
  //   });
  //   console.log(users);

  const findByUser = await prisma.user.findUniqueOrThrow({
    where: {
      id: 3,
    },
  });

  console.log(findByUser);
}

main();
