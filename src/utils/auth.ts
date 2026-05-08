import type { IUser } from "../types/IUser";
import type { Rol } from "../types/Rol";
import { getUSer, removeUser } from "./localStorage";
import { navigate } from "./navigate";

export const checkAuhtUser = (
  redireccion1: string,
  redireccion2: string,
  rol: Rol
) => {
  console.log("comienzo de checkeo");

  const user = getUSer();

  if (!user) {
    console.log("no existe en local");
    navigate(redireccion1);
    return;
  }

  //  Parsear el usuario
  const parseUser: IUser = JSON.parse(user);
  
  console.log("Usuario encontrado:", parseUser);
  console.log("Rol requerido:", rol);
  console.log("Rol del usuario:", parseUser.role);

  //  Verificar el rol DESPUÉS de parsear
  if (parseUser.role !== rol) {
    console.log("El rol no coincide. Redirigiendo...");
    navigate(redireccion2);
    return;
  }

  console.log(" Acceso permitido");
};

export const logout = () => {
  removeUser();
  navigate("/src/pages/auth/login/login.html");
};  