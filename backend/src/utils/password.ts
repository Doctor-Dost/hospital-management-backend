import bcrypt from 'bcrypt';

export const hashPassword = async (password: string) => {
  return await bcrypt.hash(password, 12);
};

export const comparePassword = async (raw: string, hashed: string) => {
  return await bcrypt.compare(raw, hashed);
};

export const generateTemporaryPassword = () => {
  return Math.random().toString(36).slice(-8); // simple 8 char temp password
};
