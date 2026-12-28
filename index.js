const config = require("./src/config");

const readCSV = require("./src/reader");
const getClient = require("./src/api");
const applyFilter = require("./src/filter");
const exportCSV = require("./src/exporter");

async function main() {

    console.log("Iniciando proceso de filtrado...\n");

    // 1. Leer archivo de entrada
    const clients = await readCSV(config.files.input);

    console.log(`Registros encontrados: ${clients.length}`);

    const filteredClients = [];

    // 2. Consultar API por cada cliente
    for (const client of clients) {

        console.log(`Consultando DNI: ${client.dni}`);

        const response = await getClient(client.dni);

        if (!response) {
            continue;
        }

        // 3. Aplicar condicion
        if (applyFilter(response, config.filter)) {

            filteredClients.push(response);

            console.log("Cliente cumple la condicion.");

        }

    }

    // 4. Exportar resultados
    await exportCSV(filteredClients, config.files.output);

    console.log("\nProceso finalizado.");

}

main().catch(error => {
    console.error("Error en el proceso:", error.message);
});