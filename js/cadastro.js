export function iniCadastro(login, main) {
  login.addEventListener("click", () => {
    login.remove();
    const form = document.createElement("div");
    form.classList.add("form1");
    form.innerHTML = `
      <h2>Cadastro</h2>
      <input type="text" placeholder="Email">
      <input type="text" placeholder="Número">
      <button>Enviar</button>
    `;
    main.appendChild(form);
  });
}