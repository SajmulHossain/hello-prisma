import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function main() {
//   const insertUsers = await prisma.user.createMany({
//     data: [
//       {
//         name: "Abdul Karim",
//         email: "Abdul Karim# gmail.com",
//       },
//       {
//         name: "Jalamoye Zalal",
//         email: "zalal@gmail.com",
//       },
//       {
//         name: "Abdul",
//         email: "Abdulgmail.com",
//       },
//       {
//         name: "Zihan",
//         email: "ziahn@gmail.com",
//       },
//       {
//         name: "Abdul Karim",
//         email: "Abdul Karim# gmail.com",
//       },
//       {
//         name: "Jalamoye Zalal",
//         email: "zalal@gmail.com",
//       },
//     ],
//   });

//   console.log(insertUsers);



const users = await prisma.user.findMany({
    orderBy: {
        id: "asc"
    },
})
console.log(users);


}

main();
