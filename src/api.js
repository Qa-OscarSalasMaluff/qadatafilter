
const axios = require("axios");
const config = require("./config");

async function getClient(dni) {

    const url = `${config.api.baseUrl}${config.api.endpoint}`;

    try {

        const response = await axios({
            method: config.api.method,
            url: url,
            headers: config.api.headers,
            params: {
                [config.api.searchParameter]: dni
            }
        });

        console.log("URL consultada:", response.config.url);
        console.log("Parametros:", response.config.params);
        console.log("Respuesta API:", response.data);

        const client = Array.isArray(response.data)
            ? response.data[0]
            : response.data;

        return client || null;

    } catch (error) {

        console.error(
            `Error consultando DNI ${dni}:`,
            error.response?.data || error.message
        );

        return null;
    }
}

module.exports = getClient;
