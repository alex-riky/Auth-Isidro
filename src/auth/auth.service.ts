import bcrypt from "bcrypt"
import UserService from "../users/user.service.js";
import { User } from "../users/users.js";
import  generateToken  from "./jwt.js";
// Servicio de autenticación que maneja registro y login de usuarios
export class AuthService{

    // Registra un nuevo usuario con email, contraseña y rol
    async register(name:string, email:string, password:string, role?:string){
        if(!email || !password){
            throw new Error("Email y contraseña son requeridos");
        }
        const passwordHash = await bcrypt.hash(password,10)
        const userService = new UserService();
        const user = await userService.createUser({name:name,email:email,password:passwordHash,role:role});
        return user;
    }

    // Autentica un usuario y genera un token JWT
    async login(email:string, password:string){
        if(!email || !password){
            throw new Error("Email y contraseña son requeridos");
        }
        const user:any = await User.findOne({email:email});

        if(!user){
            throw new Error("Usuario no encontrado");
        }

        const comparePassword = await bcrypt.compare(password, user.password)
        if(!comparePassword){
            throw new Error("Contraseña incorrecta");
        }

        const token = generateToken({
            id: user._id,
            email: user.email,
            role: user.role
        })

        return {
            accessToken: token,
            user: user
        }
    }
    
}