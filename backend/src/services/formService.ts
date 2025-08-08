import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const createForm = (userId: string, name: string, schema: object) =>
	prisma.form.create({ data: { name, schema, userId } });

export const getFormsByUser = (userId: string) =>
	prisma.form.findMany({ where: { userId } });

export const getFormById = (id: string, userId: string) =>
	prisma.form.findFirst({ where: { id, userId } });

export const updateForm = (id: string, userId: string, name: string, schema: object) =>
	prisma.form.updateMany({ where: { id, userId }, data: { name, schema } });

export const deleteForm = (id: string, userId: string) =>
	prisma.form.deleteMany({ where: { id, userId } });
