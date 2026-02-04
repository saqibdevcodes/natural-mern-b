import bcrypt from "bcrypt";
export const hashPassword = async (
  password: string,
  saltRound: number = 10,
) => {
  //hash function
  return await bcrypt.hash(password, saltRound);
};

export const comparePassword = async (
  userPassword: string,
  givenPassword: string,
) => {
  return await bcrypt.compare(userPassword, givenPassword);
};
