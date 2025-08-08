import { Router } from 'express';
import { authenticate } from '../middlewares/authMiddleware';
import { createForm, getFormsByUser, getFormById, updateForm, deleteForm } from '../services/formService';

const router = Router();
router.use(authenticate);

router.post('/', async (req, res) => {
	const { name, schema } = req.body;
	const form = await createForm((req as any).userId, name, schema);
	res.json(form);
});

router.get('/', async (req, res) => {
	const forms = await getFormsByUser((req as any).userId);
	res.json(forms);
});

router.get('/:id', async (req, res) => {
	const form = await getFormById(req.params.id, (req as any).userId);
	if (!form) return res.status(404).json({ error: 'Form not found' });
	res.json(form);
});

router.put('/:id', async (req, res) => {
	const { name, schema } = req.body;
	const result = await updateForm(req.params.id, (req as any).userId, name, schema);
	if (result.count === 0) return res.status(404).json({ error: 'Form not found or not yours' });
	res.json({ message: 'Form updated' });
});

router.delete('/:id', async (req, res) => {
	const result = await deleteForm(req.params.id, (req as any).userId);
	if (result.count === 0) return res.status(404).json({ error: 'Form not found or not yours' });
	res.json({ message: 'Form deleted' });
});

export default router;
