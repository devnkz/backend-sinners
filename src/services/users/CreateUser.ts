import { eq } from "drizzle-orm";
import { db } from "../../db/index.js";
import { usersTable } from "../../db/schema.js";
import bcrypt from "bcrypt";

type CreateUserDTO = {
  name: string;
  email: string;
  password: string;
};

const saltRounds = 10;

class CreateUserService {
  async execute({ name, email, password }: CreateUserDTO) {

    if(!name || !email || !password){
      throw new Error("Preencha todos os campos corretamente.")
    }
  
  const [existingUser] = await db
    .select({ id: usersTable.id })
    .from(usersTable)
    .where(eq(usersTable.email, email));

  if (existingUser) {
    throw new Error("Esse email já existe no sistema");
  }
    
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const [user] = await db
      .insert(usersTable)
      .values({
        name,
        email,
        password: hashedPassword,
      })
      .returning();

    return user;
  }
}

export { CreateUserService };
