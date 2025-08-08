import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const registerUser = async (email: string, password: string, name: string) => {
	const hashedPassword = await bcrypt.hash(password, 10);
	return prisma.user.create({ data: { email, password: hashedPassword, name } });
};

export const loginUser = async (email: string, password: string) => {
	const user = await prisma.user.findUnique({ where: { email } });
	if (!user) throw new Error('Invalid email or password');

	const isMatch = await bcrypt.compare(password, user.password);
	if (!isMatch) throw new Error('Invalid email or password');

	const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1d' });
	return { token, user };
};
