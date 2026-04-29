if (document.getElementById("form")) {
  document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("pass").value;

    if (email === "admin@gmail.com" && senha === "admin") {
      localStorage.setItem("logado", "true");
      window.location.href = "sistema_principal.html";
    } else {
      alert("senha e/ou email incorreto");
    }
  });
}
