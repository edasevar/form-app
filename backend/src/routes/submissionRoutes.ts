import { Router } from 'express';
import { authenticate } from '../middlewares/authMiddleware';
import { upload } from '../utils/uploadConfig';
import { createSubmissionWithFiles, getSubmissionsByForm, exportSubmissions } from '../services/submissionService';

const router = Router();

router.post('/:formId/upload', upload.array('files', 5), async (req, res) => {
	try {
		const { formId } = req.params;
		const { data } = req.body;
		const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
		const submission = await createSubmissionWithFiles(formId, parsedData, req.files as Express.Multer.File[]);
		res.json(submission);
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
});

router.get('/:formId', authenticate, async (req, res) => {
	try {
		const submissions = await getSubmissionsByForm(req.params.formId, (req as any).userId);
		res.json(submissions);
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
});

router.get('/:formId/export/csv', authenticate, async (req, res) => {
	try {
		const csv = await exportSubmissions(req.params.formId, (req as any).userId, 'csv');
		res.setHeader('Content-Disposition', 'attachment; filename=submissions.csv');
		res.setHeader('Content-Type', 'text/csv');
		res.send(csv);
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
});

router.get('/:formId/export/xlsx', authenticate, async (req, res) => {
	try {
		const buffer = await exportSubmissions(req.params.formId, (req as any).userId, 'xlsx');
		res.setHeader('Content-Disposition', 'attachment; filename=submissions.xlsx');
		res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
		res.send(buffer);
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
});

export default router;
