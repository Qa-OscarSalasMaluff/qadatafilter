const createCsvWriter = require("csv-writer").createObjectCsvWriter;

async function exportCSV(data, filePath) {

    if (data.length === 0) {
        console.log("No se encontraron registros para exportar.");
        return;
    }

    const headers = Object.keys(data[0]).map(field => ({
        id: field,
        title: field
    }));

    const csvWriter = createCsvWriter({
        path: filePath,
        header: headers
    });

    await csvWriter.writeRecords(data);

    console.log(`Archivo generado: ${filePath}`);

}

module.exports = exportCSV;