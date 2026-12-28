module.exports = {

    // Configuracion de la API
    api: {
        baseUrl: "https://api.ejemplo.com",
        endpoint: "/clientes",
        method: "GET",

        headers: {
            "Content-Type": "application/json"
        },

        searchParameter: "dni"
    },

    // Configuracion del filtro
    filter: {
        field: "sueldo",
        operator: ">=",
        value: 500000
    },

    // Archivos
    files: {
        input: "./input/clientes.csv",
        output: "./output/resultados.csv"
    }

};