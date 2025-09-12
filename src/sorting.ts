import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function main() {
    const insertUsers = await prisma.user.createMany({
        data: [
            {
                name: "Abdul Karim",
                email: "Abdul Karim# gmail.com"
            }
        ]
    })
}

main();