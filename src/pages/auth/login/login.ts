const form = document.querySelector("#form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log("Formulario enviado");

    //  Leer datos del formulario
    const formData = new FormData(form as HTMLFormElement);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    //  Validar campos vacíos
    if (!email || !password) {
      alert(" Completá email y contraseña");
      return;
    }

    //  Buscar en los usuarios guardados (clave "users")
    const usuariosGuardados = JSON.parse(localStorage.getItem("users") || "[]");
    
    const usuarioEncontrado = usuariosGuardados.find(
      (user: any) => user.email === email && user.password === password
    );

    //  Si NO lo encontró ... Error
    if (!usuarioEncontrado) {
      alert("❌ Email o contraseña incorrectos");
      return;
    }

    // Si lo encontró ... Iniciar sesión (guardar en "userData")
    usuarioEncontrado.loggedIn = true;
    localStorage.setItem("userData", JSON.stringify(usuarioEncontrado));
    
    alert(`✅ ¡Bienvenido ${usuarioEncontrado.email}!`);
    
    // Redirigir según el rol
    if (usuarioEncontrado.role === "admin") {
      window.location.href = "/src/pages/admin/home/home.html";
    } else {
      window.location.href = "/src/pages/client/home/home.html";
    }
  });
}
