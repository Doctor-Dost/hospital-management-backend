import * as bcrypt from 'bcryptjs'
import * as jwt from 'jsonwebtoken';
import { UserRole } from '../database/enums/UserRole';
import * as dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = '1h';

export const hashPassword = async (password: string): Promise<string> => {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);

};

export const comparePasswords = async(password: string, hashedPassword: string): Promise<boolean> => {
    return bcrypt.compare(password, hashedPassword);
};

// async function generateHash(password:string) {
//     const salt = await bcrypt.genSalt(10);
//     const hash = await bcrypt.hash(password, salt);
//     console.log('Password:', password);
//     console.log('Hash:', hash);
// }

// generateHash('mansi123');

interface jwtPayload {
    userId: string;
    role: UserRole;
}

export const generateToken = (payload: jwtPayload): string => {
    return jwt.sign(payload, JWT_SECRET!, {expiresIn: JWT_EXPIRES_IN});
}

export const verifyToken = (token: string): jwtPayload | null =>{
    try{
        return jwt.verify(token, JWT_SECRET!) as jwtPayload
    }catch(error){
        return null;
    }
}