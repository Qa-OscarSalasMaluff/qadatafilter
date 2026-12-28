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

        return response.data;

    } catch (error) {

        console.error(`Error consultando DNI ${dni}:`, error.message);

        return null;

    }

}

module.exports = getClient;