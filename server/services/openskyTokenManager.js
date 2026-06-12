const axios = require('axios');

let token
let tokenExpiration = null

const endpoints = {
    apiKey: 'https://auth.opensky-network.org/auth/realms/opensky-network/protocol/openid-connect/token'
}

const getToken = async () => {
    if (token && tokenExpiration && tokenExpiration > Date.now()) {
        return token
    }

    let res = await getApiKey()
    token = res.access_token
    tokenExpiration = Date.now() + res.expires_in * 1000

    return token
}

const getApiKey = async () => {
    try {
        const params = new URLSearchParams();
        params.append('client_id', process.env.OPEN_SKY_CLIENT_ID);
        params.append('client_secret', process.env.OPEN_SKY_CLIENT_SECRET);
        params.append('grant_type', 'client_credentials');

        const response = await axios.post(endpoints.apiKey, params, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        return response.data
    } catch (error) {
        console.error(error);
        return error
    }
}

module.exports = {
    getToken
}
