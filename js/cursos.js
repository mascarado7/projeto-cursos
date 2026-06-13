const btnLimpar = document.getElementById("limpar");
const Contador = document.getElementById("contador");
export const cursos = [
  {
    nome: "HTML",
    descricao: "Aprenda a criar páginas web com HTML.",
  },
  {
    nome: "CSS",
    descricao: "Estilize suas páginas com CSS.",
  },
  {
    nome: "JavaScript",
    descricao: "Adicione interatividade com JavaScript.",
  },
];

export function iniCurso(card, btn1) {
  let inscritos = JSON.parse(localStorage.getItem("inscritos")) || [];

  cursos.forEach(({ nome, descricao }, indice) => {
    const cardCurso = document.createElement("div");

    cardCurso.classList.add(`card${indice + 1}`);
    btn1.remove();
    cardCurso.innerHTML = `
            <h2>${nome}</h2>
            <p>${descricao}</p>
            <button>Inscrever-se</button>
          `;
    const btninscrever = cardCurso.querySelector("button");

    if (inscritos.includes(nome)) {
      btninscrever.innerHTML = "Inscrito ✓";
      btninscrever.style.backgroundColor = "green";
    }
      btninscrever.addEventListener("click", () => {
      
    
      if (inscritos.includes(nome)) {
        inscritos = inscritos.filter((item) => item !== nome);
        btninscrever.innerHTML = "Inscrever-se";
        btninscrever.style.backgroundColor = "";
        localStorage.setItem("inscritos", JSON.stringify(inscritos));
      } else {
      btninscrever.innerHTML = "Inscrito ✓";
      btninscrever.style.backgroundColor = "green";
      inscritos.push(nome);
      localStorage.setItem("inscritos", JSON.stringify(inscritos));
      }

      
      iniContador(Contador);
    });

    card.appendChild(cardCurso);
  });
  function iniContador(Contador) {
    Contador.innerHTML = `Voce está inscrito em ${inscritos.length} de 3 cursos`;
  }
  iniContador(Contador);
}

btnLimpar.addEventListener("click", () => {
  localStorage.removeItem("inscritos");
  location.reload();
});
