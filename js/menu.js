export function iniMenu(){

    const menu = document.getElementById("menu");

      const menu_comp = [
        { nome: "Home" },
        { nome: "Sobre" },
        { nome: "Contato" },
      ];

    menu.addEventListener("click", () => {
        menu.innerHTML = "";

        menu_comp.forEach((item) => {
          const lista_menu = document.createElement("div");

          lista_menu.classList.add("menu_l");

          lista_menu.innerHTML = `
          <li>${item.nome}</li>
    `;

          menu.appendChild(lista_menu);
        });
      });
}