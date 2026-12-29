
const config = require("./src/config");

const readCSV = require("./src/reader");
const getClient = require("./src/api");
const applyFilter = require("./src/filter");
const exportCSV = require("./src/exporter");

async function main() {

    console.log("Iniciando proceso de filtrado...\n");

    // 1. Leer archivo de entrada
    const clients = await readCSV(config.files.input);

    console.log(`Registros encontrados: ${clients.length}\n`);

    const filteredClients = [];

    // 2. Consultar API por cada DNI
    for (const client of clients) {

        console.log(`Consultando DNI: ${client.dni}`);

        const response = await getClient(client.dni);

        if (!response) {
            console.log("Cliente no encontrado.\n");
            continue;
        }

        // 3. Evaluar condiciones
        if (applyFilter(response, config.filter)) {

            filteredClients.push(response);

            console.log("Cliente cumple las condiciones.\n");

        } else {

            console.log("Cliente descartado.\n");

        }
    }

    // 4. Exportar resultados
    await exportCSV(filteredClients, config.files.output);

    console.log(`Registros procesados: ${clients.length}`);
    console.log(`Registros encontrados: ${filteredClients.length}`);

    console.log("\nProceso finalizado.");
}

main().catch(error => {
    console.error("Error en el proceso:", error.message);
});