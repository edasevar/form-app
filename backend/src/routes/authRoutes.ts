import { Router } from 'express';
import { registerUser, loginUser } from '../services/authService';

const router = Router();

router.post('/register', async (req, res) => {
	try {
		const { email, password, name } = req.body;
		const user = await registerUser(email, password, name);
		res.json(user);
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
});

router.post('/login', async (req, res) => {
	try {
		const { email, password } = req.body;
		const { token, user } = await loginUser(email, password);
		res.json({ token, user });
	} catch (err: any) {
		res.status(400).json({ error: err.message });
	}
});

export default router;
