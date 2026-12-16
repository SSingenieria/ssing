/* =========================================================
   GALERÍA DE TRABAJOS (sección "Trabajos" del inicio)
   ---------------------------------------------------------
   Solo copie las fotos en la carpeta de su categoría, numeradas:
     img/trabajos/cimentaciones/1.jpg, 2.jpg, 3.jpg ...
     img/trabajos/calculos/1.jpg, 2.jpg ...
   La página las encuentra sola (hasta "maximo" fotos por carpeta).
   Use siempre .jpg y números seguidos (1, 2, 3...).

   Para una categoría nueva: cree la carpeta y agregue una línea abajo.
   "titulos" es opcional: texto que sale sobre cada foto, por número.
     Ejemplo:  titulos: { 1: "Zapata aislada Z-1", 2: "Viga de amarre" }
   ========================================================= */
const TRABAJOS = {
    maximo: 60,
    categorias: [
        { carpeta: "estructuras", nombre: "Estructuras", titulos: {
            1: "Estructura en concreto reforzado",
            2: "Montaje de estructura metálica",
            3: "Acero de refuerzo en nudo viga-columna",
            4: "Armado de vigas y columnas en piso superior",
            5: "Pórticos metálicos para cubierta",
            6: "Bodega con cerchas metálicas",
            7: "Columnas en concreto"
        } },
        { carpeta: "cimentaciones", nombre: "Cimentaciones", titulos: {
            1: "Vaciado de viga de cimentación",
            2: "Formaletas y armado de vigas de cimentación",
            3: "Vaciado en la base de una columna"
        } },
        { carpeta: "calculos", nombre: "Cálculos y memorias", titulos: {
            1: "Diseño de estructura metálica y conexiones",
            2: "Modelo estructural y planos de detalle"
        } },
        { carpeta: "bim", nombre: "BIM y renders", titulos: {
            1: "Modelo 3D estructural en Revit"
        } },
        { carpeta: "arquitectura", nombre: "Arquitectura e interiores", titulos: {
            1: "Habitación con jardín interior",
            2: "Baño en piedra y madera",
            3: "Habitación con vigas de madera",
            4: "Habitación en tonos lila"
        } },
        { carpeta: "obras", nombre: "Obras", titulos: {
            1: "Entrepiso en construcción",
            2: "Escalera en concreto",
            3: "Vivienda de dos pisos en obra gris",
            4: "Edificación en Montería",
            5: "Afinado de piso de concreto",
            6: "Movimiento de tierras con excavadora"
        } },
        { carpeta: "remodelaciones", nombre: "Remodelaciones y acabados", titulos: {
            1: "Instalación de piso en local comercial",
            2: "Cielo raso en drywall",
            3: "Reparación de piso en planta industrial",
            4: "Cielo raso e iluminación en salón"
        } },
        { carpeta: "inspeccion", nombre: "Inspección y levantamientos", titulos: {
            1: "Levantamiento con dron y modelo 3D",
            2: "Ensayo con esclerómetro",
            3: "Levantamiento de medidas en sitio",
            4: "Nivelación de piso antes del vaciado",
            5: "Ensayo en laboratorio"
        } },
        { carpeta: "infraestructura", nombre: "Infraestructura e industria", titulos: {
            1: "Planta de tratamiento de agua",
            2: "Sistema de tuberías industriales",
            3: "Subestación eléctrica"
        } },
        { carpeta: "seguridad", nombre: "Seguridad y saneamiento", titulos: {
            1: "Inspección de arnés de seguridad",
            2: "Equipo de trabajo en campo",
            3: "Desinfección de áreas",
            4: "Fumigación de exteriores"
        } },
        { carpeta: "otros", nombre: "Otros", titulos: {} }
    ]
};

/* ---------------- A partir de aquí no necesita editar ---------------- */
(function () {
    const grid = document.getElementById("trabajos-grid");
    const filtros = document.getElementById("trabajos-filtros");
    const seccion = document.getElementById("trabajos");
    if (!grid) return;

    function existe(src) {
        return new Promise(ok => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = src; });
    }

    async function fotosDe(cat) {
        const lista = [];
        for (let n = 1; n <= TRABAJOS.maximo; n++) {
            const src = `img/trabajos/${cat.carpeta}/${n}.jpg`;
            if (!(await existe(src))) break;
            lista.push({ src, cat: cat.carpeta, nombre: cat.nombre, titulo: (cat.titulos || {})[n] || cat.nombre });
        }
        return lista;
    }

    Promise.all(TRABAJOS.categorias.map(fotosDe)).then(grupos => {
        const fotos = grupos.flat();
        if (!fotos.length) { seccion.style.display = "none"; return; }
        const usadas = TRABAJOS.categorias.filter((c, i) => grupos[i].length);

        filtros.innerHTML = `<button class="chip activo" data-f="*">Todos <small>${fotos.length}</small></button>` +
            usadas.map(c => `<button class="chip" data-f="${c.carpeta}">${c.nombre} <small>${grupos[TRABAJOS.categorias.indexOf(c)].length}</small></button>`).join("");

        grid.innerHTML = fotos.map(f => `<figure data-cat="${f.cat}"><img src="${f.src}" alt="${f.titulo}" loading="lazy"><figcaption><span>${f.nombre}</span>${f.titulo !== f.nombre ? f.titulo : ""}</figcaption></figure>`).join("");

        filtros.addEventListener("click", e => {
            const b = e.target.closest("button");
            if (!b) return;
            filtros.querySelectorAll("button").forEach(x => x.classList.toggle("activo", x === b));
            grid.querySelectorAll("figure").forEach(fig => fig.hidden = !(b.dataset.f === "*" || fig.dataset.cat === b.dataset.f));
        });

        const lb = document.getElementById("lightbox");
        grid.addEventListener("click", e => {
            const img = e.target.closest("img");
            if (!img) return;
            lb.querySelector("img").src = img.src;
            lb.classList.add("open");
        });
        lb.addEventListener("click", () => lb.classList.remove("open"));
        addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });
    });
})();
