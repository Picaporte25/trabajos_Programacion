const form = document.querySelector("#registro-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // 1. Capturar datos
    const formData = new FormData(form as HTMLFormElement);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    // 2. Leer usuarios existentes (o array vacío si no hay)
    const usuariosGuardados = JSON.parse(localStorage.getItem("users") || "[]");

    // 3. Crear nuevo usuario con rol fijo
    const nuevoUsuario = {
      email,
      password,
      role: "client",
      loggedIn: false
    };

    // 4. Agregar y guardar en localStorage
    usuariosGuardados.push(nuevoUsuario);
    localStorage.setItem("users", JSON.stringify(usuariosGuardados));
    
    
    alert("Registrado");
  });
}