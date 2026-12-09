// Portal do Rock · Lucas da Costa Ferreira

const bandas = [
  { nome: "Queen", ano: 1970, origem: "Londres, Inglaterra", genero: "Rock", album: "A Night at the Opera (1975)", logo: "img/queen.png", site: "https://www.queenonline.com", cor: "#c9a24b", fundo: "claro" },
  { nome: "Iron Maiden", ano: 1975, origem: "Londres, Inglaterra", genero: "Heavy metal", album: "The Number of the Beast (1982)", logo: "img/iron-maiden.png", site: "https://www.ironmaiden.com", cor: "#e0302b", fundo: "escuro" },
  { nome: "Metallica", ano: 1981, origem: "Los Angeles, EUA", genero: "Thrash metal", album: "Master of Puppets (1986)", logo: "img/metallica.png", site: "https://www.metallica.com", cor: "#9aa3ad", fundo: "escuro" },
  { nome: "Red Hot Chili Peppers", ano: 1983, origem: "Los Angeles, EUA", genero: "Funk rock", album: "Californication (1999)", logo: "img/red-hot-chili-peppers.png", site: "https://redhotchilipeppers.com", cor: "#e0302b", fundo: "claro" },
  { nome: "Nirvana", ano: 1987, origem: "Aberdeen, EUA", genero: "Grunge", album: "Nevermind (1991)", logo: "img/nirvana.png", site: "https://www.nirvana.com", cor: "#f4d21f", fundo: "escuro" },
  { nome: "Green Day", ano: 1987, origem: "Berkeley, EUA", genero: "Punk rock", album: "Dookie (1994)", logo: "img/green-day.png", site: "https://www.greenday.com", cor: "#a8c23a", fundo: "escuro" },
  { nome: "Linkin Park", ano: 1996, origem: "Agoura Hills, EUA", genero: "Rock alternativo", album: "Hybrid Theory (2000)", logo: "img/linkin-park.png", site: "https://www.linkinpark.com", cor: "#e11d2a", fundo: "claro" }
];

const grade = document.getElementById("grade");
const busca = document.getElementById("busca");
const filtros = document.getElementById("filtros");
const decadas = ["Todas", ...new Set(bandas.map((b) => `${Math.floor(b.ano / 10) * 10}s`))];
let decada = "Todas";

filtros.innerHTML = decadas.map((d) => `<button type="button" class="chip" aria-pressed="${d === decada}">${d === "Todas" ? d : "Anos " + d.slice(2)}</button>`).join("");

const semAcento = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function render() {
  const termo = semAcento(busca.value.trim());
  const lista = bandas.filter((b) =>
    (decada === "Todas" || `${Math.floor(b.ano / 10) * 10}s` === decada) &&
    semAcento(`${b.nome} ${b.genero} ${b.album} ${b.origem}`).includes(termo));
  grade.innerHTML = lista.map((b) => `
    <a class="band" href="${b.site}" target="_blank" rel="noopener" style="--cor:${b.cor}">
      <div class="band__logo band__logo--${b.fundo}"><img src="${b.logo}" alt="Logo ${b.nome}" loading="lazy"></div>
      <div class="band__body">
        <span class="band__ano">Desde ${b.ano}</span>
        <h2>${b.nome}</h2>
        <dl>
          <div><dt>Origem</dt><dd>${b.origem}</dd></div>
          <div><dt>Gênero</dt><dd>${b.genero}</dd></div>
          <div><dt>Álbum para começar</dt><dd>${b.album}</dd></div>
        </dl>
        <span class="band__link">Site oficial ↗</span>
      </div>
    </a>`).join("");
  document.getElementById("contagem").textContent = `${lista.length} ${lista.length === 1 ? "banda" : "bandas"}`;
  document.getElementById("vazio").hidden = lista.length > 0;
}

filtros.addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  decada = decadas[[...filtros.children].indexOf(b)];
  [...filtros.children].forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
  render();
});
busca.addEventListener("input", render);
render();
