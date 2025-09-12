import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function main() {
  // const result = await prisma.user.create({
  //   data: {
  //     name: "jamil hasan",
  //     email: "jamil@gmail.com",
  //     profilePhoto: "https://oikire.com"
  //   },
  // });

  //   console.log(result);

  // const users = await prisma.user.findMany();
  // console.log(users);

  //   const findByUser = await prisma.user.findUniqueOrThrow({
  //     where: {
  //       id: 3,
  //     },
  //   });

  //   console.log(findByUser);

  // *** data update
  // const updated = await prisma.user.update({
  //     where: {
  //         id: 1,
  //     },
  //     data: {
  //         email: "updatedEmail@gmail.com"
  //     }
  // })

  // console.log(updated);

  // const updatedData = await prisma.user.updateMany({ //* return count value
  //     where: {
  //         profilePhoto: null
  //     },
  //     data: {
  //         profilePhoto: "https://example.com/images"
  //     }
  // })

  // console.log(updatedData);

  //   const updatedData1 = await prisma.user.updateManyAndReturn({
  //     //return updated data only
  //     where: {
  //       profilePhoto: "https://example.com/images",
  //     },
  //     data: {
  //       profilePhoto: null,
  //     },
  //   });

  //   console.log(updatedData1);

  // * deleting data
  const deletedData = await prisma.user.delete({
    where: {
      id: 1,
    },
  });

  console.log(deletedData);
}

main();
