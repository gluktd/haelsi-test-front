import { OpenAPIClientAxios } from 'openapi-client-axios'
import {type Client as AppointmentsApiClient } from '../types/openapi.d.ts'

export default defineNuxtPlugin( async (nuxtApp) => {
    const baseUrl = import.meta.env.VITE_API_URL;
    const apiClient = new OpenAPIClientAxios({
        definition: baseUrl + '/docs/openapi.json',
        withServer: 1,
        axiosConfigDefaults: {
            baseURL: baseUrl
        }
    })

    const client = await apiClient.getClient<AppointmentsApiClient>()

    return {
        provide: {
            client
        }
    };
});

