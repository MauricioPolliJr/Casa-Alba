const SERVICOS = [
    { cat: "Cabelo", nome: "Corte e escova", desc: "Modelagem pensada para o seu rosto.", preco: 95, duracao: "1h30" },
    { cat: "Cabelo", nome: "Progressiva", desc: "Alisamento com avaliação do fio.", preco: 280, duracao: "3 a 4 horas" },
    { cat: "Cabelo", nome: "Coloração e mechas", desc: "Cor com acompanhamento.", preco: 160, duracao: "2 a 4 horas" },
    { cat: "Maquiagem", nome: "Maquiagem social", desc: "Para o dia a dia e jantares.", preco: 140, duracao: "1 hora" },
    { cat: "Maquiagem", nome: "Maquiagem para eventos", desc: "Formaturas, festas e casamentos.", preco: 180, duracao: "1h30" },
    { cat: "Maquiagem", nome: "Aula de automaquiagem", desc: "Aprenda a valorizar o seu rosto.", preco: 220, duracao: "2 horas" },
    { cat: "Unhas", nome: "Manicure", desc: "Cuidado completo das mãos.", preco: 40, duracao: "45 min" },
    { cat: "Unhas", nome: "Pedicure", desc: "Cuidado completo dos pés.", preco: 50, duracao: "1 hora" },
    { cat: "Unhas", nome: "Alongamento", desc: "Gel ou fibra, com manutenção.", preco: 150, duracao: "2 horas" },
    { cat: "Estética", nome: "Limpeza de pele", desc: "Higienização e hidratação profunda.", preco: 160, duracao: "1h15" },
    { cat: "Estética", nome: "Design de sobrancelha", desc: "Com ou sem henna.", preco: 45, duracao: "40 min" },
    { cat: "Estética", nome: "Massagem relaxante", desc: "50 minutos de pausa.", preco: 170, duracao: "50 min" }
];
const CATEGORIAS = ["Todos", ...new Set(SERVICOS.map(s => s.cat))];
const WHATSAPP = "5519999990005";
const $ = id => document.getElementById(id);
const moeda = v => "R$ " + v;

const lista = $("lista"), filtros = $("filtros"), selectServico = $("servico");

function criarFiltros() {
    CATEGORIAS.forEach((c, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn botao-filtro" + (i === 0 ? " ativo" : "");
        b.textContent = c;
        b.addEventListener("click", () => {
            filtros.querySelectorAll(".botao-filtro").forEach(x => x.classList.toggle("ativo", x === b));
            renderizar(c);
        });
        filtros.appendChild(b);
    });
}

function renderizar(cat) {
    lista.innerHTML = "";
    SERVICOS.filter(s => cat === "Todos" || s.cat === cat).forEach(s => {
        const col = document.createElement("div");
        col.className = "col";
        col.innerHTML = `
      <article class="card card-servico">
        <div class="card-body d-flex flex-column">
          <span class="categoria">${s.cat}</span>
          <h3 class="h4 mt-1">${s.nome}</h3>
          <p class="flex-grow-1">${s.desc}<br><small>Duração média: ${s.duracao}</small></p>
          <span class="preco">a partir de ${moeda(s.preco)}</span>
        </div>
      </article>`;
        lista.appendChild(col);
    });
}

function irParaAgendamento(nome) {
    selectServico.value = nome;
    $("agendar").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("nome").focus({ preventScroll: true }), 600);
}
document.querySelectorAll("[data-servico]").forEach(b => b.addEventListener("click", () => irParaAgendamento(b.dataset.servico)));

[...SERVICOS.map(s => s.nome), "Pacote para noivas"].forEach(n => {
    const o = document.createElement("option");
    o.value = o.textContent = n;
    selectServico.appendChild(o);
});

const form = $("formulario"), tel = $("telefone"), data = $("data");
const hoje = new Date().toISOString().slice(0, 10);
data.min = hoje;
tel.addEventListener("input", () => {
    const d = tel.value.replace(/\D/g, "").slice(0, 11);
    tel.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length > 10 ? 7 : 6)}-${d.slice(d.length > 10 ? 7 : 6)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
});
form.addEventListener("submit", e => {
    e.preventDefault();
    const digitos = tel.value.replace(/\D/g, "");
    tel.setCustomValidity(digitos.length === 10 || digitos.length === 11 ? "" : "invalido");
    data.setCustomValidity(data.value && data.value >= hoje ? "" : "invalida");
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;
    const [a, m, d] = data.value.split("-");
    const texto = `Olá! Sou ${$("nome").value.trim()} (${tel.value}). Quero agendar: ${selectServico.value}, dia ${d}/${m}/${a}, no período da ${form.periodo.value.toLowerCase()}.` + ($("obs").value.trim() ? ` Observações: ${$("obs").value.trim()}` : "");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");
    $("retorno").innerHTML = '<div class="alert alert-success mb-0" role="alert">Pronto! Abrimos o WhatsApp com a sua mensagem. Basta enviar para confirmar o horário.</div>';
    form.reset();
    form.classList.remove("was-validated");
});


const menu = $("menu");
const marcarMenu = () => menu.classList.toggle("menu-escuro", window.scrollY > 60);
window.addEventListener("scroll", marcarMenu, { passive: true });
marcarMenu();
document.querySelectorAll(".navbar-nav a").forEach(a => a.addEventListener("click", () => {
    const c = bootstrap.Collapse.getInstance($("nav"));
    if (c) c.hide();
}));

$("ano").textContent = new Date().getFullYear();
criarFiltros();
renderizar("Todos");