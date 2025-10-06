import { showError } from './utils.js';

const BASE_URL = 'https://mindicador.cl/api';

export const fetchExchangeRates = async () => {
    try {
        const response = await fetch(BASE_URL);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching exchange rates:', error);
        throw new Error('No se pudieron obtener las tasas de cambio. Intenta nuevamente.');
    }
};

export const fetchHistoricalData = async (currencyCode, days = 10) => {
    try {
        const response = await fetch(`${BASE_URL}/${currencyCode}`);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        
        if (data.serie && data.serie.length > 0) {
            const last10Days = data.serie.slice(0, days).reverse();
            return last10Days;
        }
        
        throw new Error('No hay datos históricos disponibles');
    } catch (error) {
        console.error('Error fetching historical data:', error);
        throw new Error(`No se pudieron obtener los datos históricos para ${currencyCode}`);
    }
};