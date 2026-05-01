import UserService from "./user.service.js";

const userService = new UserService();

// El usuario debe estar autenticado para acceder a esta ruta
async function currentUser(req:any, res:any) {
    // Obtener información del usuario autenticado
    const id = req.user.id; // Suponiendo que el email del usuario autenticado está disponible en req.user
    const user = await userService.getCurrentUser(id);
    res.status(200).json(user);
}

export {
    currentUser
}