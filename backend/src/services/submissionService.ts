import { PrismaClient } from '@prisma/client';
import { sendEmail } from '../utils/emailService';
import { Parser as Json2CsvParser } from 'json2csv';
import ExcelJS from 'exceljs';

const prisma = new PrismaClient();

export const createSubmissionWithFiles = async (formId: string, data: object, files: Express.Multer.File[]) => {
	const form = await prisma.form.findUnique({ where: { id: formId }, include: { user: true } });
	if (!form) throw new Error('Form not found');

	const submission = await prisma.submission.create({ data: { formId, data } });

	if (files?.length) {
		await prisma.file.createMany({
			data: files.map(file => ({
				submissionId: submission.id,
				fileName: file.originalname,
				filePath: file.path,
				mimeType: file.mimetype,
				size: file.size
			}))
		});
	}

	const emailHtml = `<h2>New submission for: ${form.name}</h2><pre>${JSON.stringify(data, null, 2)}</pre>`;
	await sendEmail(form.user.email, `New Submission: ${form.name}`, emailHtml);

	return submission;
};

export const getSubmissionsByForm = (formId: string, userId: string) =>
	prisma.submission.findMany({
		where: { formId, form: { userId } },
		orderBy: { createdAt: 'desc' }
	});

export const exportSubmissions = async (formId: string, userId: string, format: 'csv' | 'xlsx') => {
	const form = await prisma.form.findFirst({ where: { id: formId, userId } });
	if (!form) throw new Error('Form not found or access denied');

	const submissions = await prisma.submission.findMany({
		where: { formId },
		orderBy: { createdAt: 'desc' }
	});

	const rows = submissions.map(s => ({
		id: s.id,
		createdAt: s.createdAt,
		...s.data as object
	}));

	if (format === 'csv') {
		const parser = new Json2CsvParser();
		return parser.parse(rows);
	}

	const workbook = new ExcelJS.Workbook();
	const sheet = workbook.addWorksheet('Submissions');
	if (rows.length) {
		sheet.columns = Object.keys(rows[0]).map(key => ({ header: key, key }));
		rows.forEach(row => sheet.addRow(row));
	}
	return workbook.xlsx.writeBuffer();
};
