export const cambiarTituloPagina = (idPagina) => {
    const titulos = {
    "Pagina Principal": "Página Principal",
    "Preguntas Frecuentes": "Preguntas Frecuentes",
    "Contacto": "Contacto"
    }
    document.title = titulos[idPagina] || "Calistenia"
}