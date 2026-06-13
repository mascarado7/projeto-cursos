import { iniCurso } from "./cursos.js";
import { iniMenu } from "./menu.js";
import { iniCadastro } from "./cadastro.js";

const btn1 = document.getElementById("começar");
const card = document.getElementById("card");
const login = document.getElementById("login");
const main = document.querySelector("main");
const menu = document.getElementById("menu");

btn1.addEventListener("click", () => iniCurso(card, btn1));
iniMenu(menu);
iniCadastro(login, main);