import { User } from "./users.js";

// Servicio para gestionar operaciones de usuario en la base de datos
export default class UserService {
    // Crea un nuevo usuario en la base de datos
    async createUser(userData: { name: string; email: string; password: string; role?: string | undefined }) {
        const user = new User(userData);
        await user.save();
        return user;
    }

    // Obtiene un usuario por su ID
    async getCurrentUser(userId: string) {
        const user = await User.findById(userId);
        return user;
    }
}