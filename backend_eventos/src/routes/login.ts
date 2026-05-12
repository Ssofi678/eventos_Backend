import express, { Request, Response } from 'express';

const router = express.Router();

const USER = {
    username: "admin",
    password: "1234"
};

router.post('/login', (req: Request, res: Response) => {
    console.log(req.body);
    const { username, password } = req.body;

    if (username === USER.username && password === USER.password) {
        return res.json({ message: "Login exitoso" });
    } else {
        return res.status(401).json({ message: "Credenciales incorrectas" });
    }
});

export default router;
