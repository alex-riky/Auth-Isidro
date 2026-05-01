import { AuthService } from "./auth.service.js";

const authService = new AuthService();

// Controlador para registrar un nuevo usuario
async function register(req:any, res:any){
    const { name, email, password, role } = req.body;
    try {
        const user = await authService.register(name, email, password, role);
        res.status(201).json(user);
    } catch (error:any) {
        res.status(400).json({error: error.message});
    }
}

// Controlador para autenticar un usuario existente
async function login(req:any, res:any){
    const { email, password } = req.body;
    try {
        const user = await authService.login(email, password)
        res.status(200).json(user)
    } catch (error:any) {
        res.status(400).json({error: error.message})
    }
}

export { login, register }