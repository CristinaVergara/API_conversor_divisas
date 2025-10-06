import { fetchExchangeRates, fetchHistoricalData } from './api.js';
import { createChart, destroyChart } from './chart.js';
import { 
    formatCurrency, 
    showElement, 
    hideElement, 
    showError,
    formatDate 
} from './utils.js';

const clpAmountInput = document.getElementById('clpAmount');
const currencySelect = document.getElementById('currencySelect');
const convertBtn = document.getElementById('convertBtn');
const resultDiv = document.getElementById('result');
const loadingDiv = document.getElementById('loading');
const chartCanvas = document.getElementById('chart');

const currencyNames = {
    'dolar': 'Dólar Americano',
    'euro': 'Euro'
};

const convertCurrency = async () => {
    const clpAmount = parseFloat(clpAmountInput.value);
    const selectedCurrency = currencySelect.value;
    
    if (!clpAmount || clpAmount <= 0) {
        showError('Por favor ingresa un monto válido en pesos chilenos', resultDiv);
        destroyChart();
        return;
    }
    

    hideElement(resultDiv);
    showElement(loadingDiv);
    destroyChart();
    
    try {
        const exchangeData = await fetchExchangeRates();
        const currentRate = exchangeData[selectedCurrency];
        
        if (!currentRate || !currentRate.valor) {
            throw new Error(`No se pudo obtener el valor actual del ${currencyNames[selectedCurrency]}`);
        }
        
    
        const convertedAmount = clpAmount / currentRate.valor;
        const currentValue = currentRate.valor;
        

        const historicalData = await fetchHistoricalData(selectedCurrency);
        

        resultDiv.innerHTML = `
            <div class="success">
                <h3>✅ Conversión Exitosa</h3>
                <p><strong>${formatCurrency(clpAmount, 'CLP')}</strong> equivalen a <strong>${formatCurrency(convertedAmount, selectedCurrency === 'dolar' ? 'USD' : 'EUR')}</strong></p>
                <p><small>Tipo de cambio actual: ${formatCurrency(currentValue, 'CLP')} por 1 ${selectedCurrency === 'dolar' ? 'USD' : 'EUR'}</small></p>
                <p><small>Fecha de la tasa: ${formatDate(currentRate.fecha)}</small></p>
            </div>
        `;
        
    
        createChart(historicalData, currencyNames[selectedCurrency]);
        
        hideElement(loadingDiv);
        showElement(resultDiv);
        
    } catch (error) {
        console.error('Error en la conversión:', error);
        hideElement(loadingDiv);
        showError(error.message, resultDiv);
        destroyChart();
    }
};

convertBtn.addEventListener('click', convertCurrency);

clpAmountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertCurrency();
    }
});

clpAmountInput.addEventListener('input', () => {
    hideElement(resultDiv);
    destroyChart();
});

currencySelect.addEventListener('change', () => {
    hideElement(resultDiv);
    destroyChart();
});

console.log('Conversor de monedas inicializado correctamente');