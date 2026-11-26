// Reprodução do bug: rolagem de 4 dados deveria somar 16 (3+5+2+6).
import { resumoParaChat, somarRolagem } from "./rolagem.mjs";

const r = resumoParaChat(4);
console.log("dados:", r.dados.join(","), "| total:", r.total);

const direto = somarRolagem([3, 5, 2, 6]);
console.log("soma direta [3,5,2,6]:", direto);

// Caso extra: 2 dados
const r2 = resumoParaChat(2);
console.log("2 dados:", r2.dados.join(","), "| total:", r2.total);
