module.exports = {

    api: {
        baseUrl: "http://localhost:3000",
        endpoint: "/clientes",
        method: "GET",

        headers: {
            "Content-Type": "application/json"
        },

        searchParameter: "dni"
    },

    filter: {
        logic: "AND",

        conditions: [
            {
                field: "sueldo",
                operator: ">=",
                value: 1500
            },
            {
                field: "scoring",
                operator: "===",
                value: 1
            }
        ]
    },

    files: {
        input: "./input/clientes.csv",
        output: "./output/resultados.csv"
    }

};
