// ========== Configuration & Constants ==========
const DEFAULTS = {
    insurance: {
        owned: 0.04,      // 4% of vehicle price per year for owned vehicles
        leased: 0.04      // 4% of vehicle price per year for leased vehicles (same as owned)
    },
    maintenance: {
        owned: 0.02,      // 2% of vehicle price per year
        leased: 0         // 0 for leasing (included in monthly payment)
    },
    depreciation: [
        { year: 1, rate: 0.20 },  // -20% first year
        { year: 2, rate: 0.12 },  // -12% second year (adjusted from 15%)
        { year: 3, rate: 0.08 },  // -8% per year 3-7 (adjusted from 10%)
        { year: 8, rate: 0.04 }   // -4% per year after (adjusted from 5%)
    ],
    mileage: {
        annual: 12000,           // km per year
        penaltyRate: 0.10,       // €0.10 per km over limit
        depreciationImpact: 0.02 // -2% per 10,000 km over average (adjusted from 5%)
    },
    loa: {
        buyoutPercent: 0.45,     // 45% of initial price after typical lease (realistic dealer pricing)
        buyoutYear: 3
    },
    scenarios: [3, 5, 7]         // Years to compare
};

// ========== State Management ==========
const state = {
    optionA: { type: null, data: {} },
    optionB: { type: null, data: {} }
};

let chartInstance = null;

// ========== Form Templates ==========
function getFormTemplates() {
    return {
        cash: (id) => `
            <div class="form-group">
                <label>${t('fields.condition')}</label>
                <div style="display: flex; gap: 1.5rem; margin-top: 0.5rem;">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="radio" name="${id}-condition" id="${id}-new" value="new" checked style="width: auto;">
                        <span>${t('fields.new')}</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="radio" name="${id}-condition" id="${id}-used" value="used" style="width: auto;">
                        <span>${t('fields.used')}</span>
                    </label>
                </div>
            </div>
            
            <div class="form-group" id="${id}-mileage-group" style="display: none;">
                <label for="${id}-initial-mileage">${t('fields.currentMileage')}</label>
                <input type="number" id="${id}-initial-mileage" min="0" step="1000" value="50000">
            </div>
            
            <div class="form-group">
                <label for="${id}-price">${t('fields.vehiclePrice')}</label>
                <div class="input-with-unit">
                    <input type="number" id="${id}-price" required min="0" step="100" value="25000">
                    <span class="input-unit">€</span>
                </div>
            </div>
            
            <div class="advanced-options">
                <button type="button" class="advanced-toggle" onclick="toggleAdvanced('${id}')">
                    ${t('fields.advancedOptions')}
                </button>
                <div class="advanced-content" id="${id}-advanced">
                    <div class="form-group">
                        <label for="${id}-insurance">${t('fields.insurance')} (€)</label>
                        <input type="number" id="${id}-insurance" min="0" step="50" value="1000" class="auto-field">
                    </div>
                    <div class="form-group">
                        <label for="${id}-mileage">${t('fields.actualMileage')}</label>
                        <input type="number" id="${id}-mileage" min="0" step="1000" value="${DEFAULTS.mileage.annual}">
                    </div>
                    <div class="form-group">
                        <label for="${id}-registration">${t('fields.registrationFees')} (€)</label>
                        <input type="number" id="${id}-registration" min="0" step="10" value="150">
                    </div>
                </div>
            </div>
        `,
        
        loan: (id) => `
            <div class="form-group">
                <label>${t('fields.condition')}</label>
                <div style="display: flex; gap: 1.5rem; margin-top: 0.5rem;">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="radio" name="${id}-condition" id="${id}-new" value="new" checked style="width: auto;">
                        <span>${t('fields.new')}</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="radio" name="${id}-condition" id="${id}-used" value="used" style="width: auto;">
                        <span>${t('fields.used')}</span>
                    </label>
                </div>
            </div>
            
            <div class="form-group" id="${id}-mileage-group" style="display: none;">
                <label for="${id}-initial-mileage">${t('fields.currentMileage')}</label>
                <input type="number" id="${id}-initial-mileage" min="0" step="1000" value="50000">
            </div>
            
            <div class="form-group">
                <label for="${id}-price">${t('fields.vehiclePrice')} (€)</label>
                <div class="input-with-unit">
                    <input type="number" id="${id}-price" required min="0" step="100" value="25000">
                    <span class="input-unit">€</span>
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="${id}-downpayment">${t('fields.downPayment')} (€)</label>
                    <div class="input-with-unit">
                        <input type="number" id="${id}-downpayment" required min="0" step="100" value="5000">
                        <span class="input-unit">€</span>
                    </div>
                </div>
                <div class="form-group">
                    <label for="${id}-rate">${t('fields.interestRate')}</label>
                    <div class="input-with-unit">
                        <input type="number" id="${id}-rate" required min="0" max="20" step="0.1" value="3.5">
                        <span class="input-unit">%</span>
                    </div>
                </div>
            </div>
            
            <div class="form-group">
                <label for="${id}-duration">${t('fields.loanDuration')}</label>
                <input type="number" id="${id}-duration" required min="12" max="84" step="6" value="48">
            </div>
            
            <div class="advanced-options">
                <button type="button" class="advanced-toggle" onclick="toggleAdvanced('${id}')">
                    ${t('fields.advancedOptions')}
                </button>
                <div class="advanced-content" id="${id}-advanced">
                    <div class="form-group">
                        <label for="${id}-insurance">${t('fields.insurance')} (€)</label>
                        <input type="number" id="${id}-insurance" min="0" step="50" value="1000" class="auto-field">
                    </div>
                    <div class="form-group">
                        <label for="${id}-mileage">${t('fields.actualMileage')}</label>
                        <input type="number" id="${id}-mileage" min="0" step="1000" value="${DEFAULTS.mileage.annual}">
                    </div>
                    <div class="form-group">
                        <label for="${id}-fees">${t('fields.loanFees')} (€)</label>
                        <input type="number" id="${id}-fees" min="0" step="50" value="300">
                    </div>
                    <div class="form-group">
                        <label for="${id}-registration">${t('fields.registrationFees')} (€)</label>
                        <input type="number" id="${id}-registration" min="0" step="10" value="150">
                    </div>
                </div>
            </div>
        `,
        
        lld: (id) => `
            <div class="form-group">
                <label for="${id}-price">${t('fields.vehiclePrice')} (€)</label>
                <div class="input-with-unit">
                    <input type="number" id="${id}-price" required min="0" step="100" value="25000">
                    <span class="input-unit">€</span>
                </div>
            </div>
            
            <div class="form-group">
                <label for="${id}-monthly">${t('fields.monthlyPayment')} (€)</label>
                <div class="input-with-unit">
                    <input type="number" id="${id}-monthly" required min="0" step="10" value="350">
                    <span class="input-unit">€/mo</span>
                </div>
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem;">
                    ${t('descriptions.lld')}
                </p>
            </div>
            
            <div class="form-group">
                <label for="${id}-mileage-limit">${t('fields.mileageLimit')}</label>
                <input type="number" id="${id}-mileage-limit" required min="5000" step="1000" value="12000">
            </div>
            
            <div class="advanced-options">
                <button type="button" class="advanced-toggle" onclick="toggleAdvanced('${id}')">
                    ${t('fields.advancedOptions')}
                </button>
                <div class="advanced-content" id="${id}-advanced">
                    <div class="form-group">
                        <label for="${id}-downpayment">${t('fields.initialPayment')} (€)</label>
                        <input type="number" id="${id}-downpayment" min="0" step="100" value="0">
                    </div>
                    <div class="form-group">
                        <label for="${id}-actual-mileage">${t('fields.actualMileage')}</label>
                        <input type="number" id="${id}-actual-mileage" min="0" step="1000" value="${DEFAULTS.mileage.annual}">
                    </div>
                    <div class="form-group">
                        <label for="${id}-insurance">${t('fields.insurance')} (€)</label>
                        <input type="number" id="${id}-insurance" min="0" step="50" value="1000" class="auto-field">
                    </div>
                    <div class="form-group">
                        <label for="${id}-return-fees">${t('fields.returnFees')} (€)</label>
                        <input type="number" id="${id}-return-fees" min="0" step="50" value="200">
                    </div>
                </div>
            </div>
        `,
        
        loa: (id) => `
            <div class="form-group">
                <label for="${id}-price">${t('fields.vehiclePrice')} (€)</label>
                <div class="input-with-unit">
                    <input type="number" id="${id}-price" required min="0" step="100" value="25000">
                    <span class="input-unit">€</span>
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="${id}-monthly">${t('fields.monthlyPayment')} (€)</label>
                    <div class="input-with-unit">
                        <input type="number" id="${id}-monthly" required min="0" step="10" value="300">
                        <span class="input-unit">€/mo</span>
                    </div>
                </div>
                <div class="form-group">
                    <label for="${id}-duration">${t('fields.leaseDuration')}</label>
                    <input type="number" id="${id}-duration" required min="12" max="60" step="6" value="36">
                </div>
            </div>
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.5rem; margin-bottom: 1rem;">
                ${t('descriptions.loa')}
            </p>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="${id}-buyout">${t('fields.buyoutPrice')} (€)</label>
                    <div class="input-with-unit">
                        <input type="number" id="${id}-buyout" required min="0" step="100" value="16200" class="auto-field">
                        <span class="input-unit">€</span>
                    </div>
                </div>
                <div class="form-group">
                    <label for="${id}-mileage-limit">${t('fields.mileageLimit')}</label>
                    <input type="number" id="${id}-mileage-limit" required min="5000" step="1000" value="12000">
                </div>
            </div>
            
            <div class="advanced-options">
                <button type="button" class="advanced-toggle" onclick="toggleAdvanced('${id}')">
                    ${t('fields.advancedOptions')}
                </button>
                <div class="advanced-content" id="${id}-advanced">
                    <div class="form-group">
                        <label for="${id}-downpayment">${t('fields.initialPayment')} (€)</label>
                        <input type="number" id="${id}-downpayment" min="0" step="100" value="0">
                    </div>
                    <div class="form-group">
                        <label for="${id}-actual-mileage">${t('fields.actualMileage')}</label>
                        <input type="number" id="${id}-actual-mileage" min="0" step="1000" value="${DEFAULTS.mileage.annual}">
                    </div>
                    <div class="checkbox-group">
                        <input type="checkbox" id="${id}-maintenance-included" checked>
                        <label for="${id}-maintenance-included">${t('fields.maintenanceIncluded')}</label>
                    </div>
                    <div class="form-group" id="${id}-maintenance-group" style="display: none;">
                        <label for="${id}-maintenance">${t('fields.maintenance')} (€)</label>
                        <input type="number" id="${id}-maintenance" min="0" step="50" value="250" class="auto-field">
                    </div>
                    <div class="form-group">
                        <label for="${id}-insurance">${t('fields.insurance')} (€)</label>
                        <input type="number" id="${id}-insurance" min="0" step="50" value="1000" class="auto-field">
                    </div>
                </div>
            </div>
        `
    };
}

const formTemplates = getFormTemplates();

// ========== Auto-calculation Helper ==========
function updateAutoFields(formId, vehiclePrice) {
    const insuranceField = document.getElementById(`${formId}-insurance`);
    const buyoutField = document.getElementById(`${formId}-buyout`);
    
    if (insuranceField && insuranceField.classList.contains('auto-field') && !insuranceField.dataset.userModified) {
        const insuranceValue = Math.round(vehiclePrice * DEFAULTS.insurance.owned);
        insuranceField.value = insuranceValue;
    }
    
    // Auto-calculate Finance Lease buyout price based on actual vehicle depreciation
    if (buyoutField && buyoutField.classList.contains('auto-field') && !buyoutField.dataset.userModified) {
        // Get the lease duration to calculate depreciation
        const durationField = document.getElementById(`${formId}-duration`);
        const leaseDurationMonths = durationField ? parseFloat(durationField.value) || 36 : 36;
        const leaseDurationYears = leaseDurationMonths / 12;
        
        // Get mileage (use mileage-limit if available, otherwise default)
        const mileageLimitField = document.getElementById(`${formId}-mileage-limit`);
        const annualMileage = mileageLimitField ? parseFloat(mileageLimitField.value) || DEFAULTS.mileage.annual : DEFAULTS.mileage.annual;
        
        // Calculate the market value after depreciation
        const depreciatedValue = calculateDepreciation(vehiclePrice, leaseDurationYears, annualMileage);
        // Round down to nearest hundred
        const buyoutValue = Math.floor(depreciatedValue / 100) * 100;
        buyoutField.value = buyoutValue;
    }
}

function markFieldAsUserModified(field) {
    field.dataset.userModified = 'true';
}

// ========== Initialization ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeI18n();
    setupEventListeners();
});

function setupEventListeners() {
    // Language selector
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.addEventListener('change', (e) => {
            setLanguage(e.target.value);
        });
    }
    
    // Payment type selectors
    document.getElementById('paymentTypeA').addEventListener('change', (e) => handleTypeChange('A', e.target.value));
    document.getElementById('paymentTypeB').addEventListener('change', (e) => handleTypeChange('B', e.target.value));
    
    // Compare button
    document.getElementById('compareBtn').addEventListener('click', performComparison);
    
    // Toggle charts
    document.getElementById('toggleCharts').addEventListener('click', toggleCharts);
}

function handleTypeChange(option, type) {
    const formId = `form${option}`;
    const form = document.getElementById(formId);
    
    if (!type) {
        form.innerHTML = '';
        state[`option${option}`] = { type: null, data: {} };
        updateCompareButton();
        return;
    }
    
    renderForm(formId, `option${option}`, type);
    state[`option${option}`].type = type;
    
    updateCompareButton();
}

function renderForm(formId, optionKey, type) {
    const form = document.getElementById(formId);
    const templates = getFormTemplates();
    
    form.innerHTML = templates[type](formId);
    
    // Setup auto-calculation for price changes
    const priceInput = document.getElementById(`${formId}-price`);
    if (priceInput) {
        // Initial calculation
        updateAutoFields(formId, parseFloat(priceInput.value) || 25000);
        
        // Update on price change
        priceInput.addEventListener('input', (e) => {
            const price = parseFloat(e.target.value) || 0;
            updateAutoFields(formId, price);
        });
    }
    
    // Mark auto-fields as user-modified when user edits them
    const autoFields = form.querySelectorAll('.auto-field');
    autoFields.forEach(field => {
        field.addEventListener('input', () => markFieldAsUserModified(field));
    });
    
    // Setup new/used toggle for cash and loan
    if (type === 'cash' || type === 'loan') {
        const newRadio = document.getElementById(`${formId}-new`);
        const usedRadio = document.getElementById(`${formId}-used`);
        const mileageGroup = document.getElementById(`${formId}-mileage-group`);
        
        const toggleMileageField = () => {
            mileageGroup.style.display = usedRadio.checked ? 'block' : 'none';
        };
        
        newRadio.addEventListener('change', toggleMileageField);
        usedRadio.addEventListener('change', toggleMileageField);
    }
    
    // For Finance Lease: update buyout price when duration or mileage limit changes
    if (type === 'loa') {
        const durationField = document.getElementById(`${formId}-duration`);
        const mileageLimitField = document.getElementById(`${formId}-mileage-limit`);
        
        if (durationField) {
            durationField.addEventListener('input', () => {
                const price = parseFloat(priceInput?.value) || 25000;
                updateAutoFields(formId, price);
            });
        }
        
        if (mileageLimitField) {
            mileageLimitField.addEventListener('input', () => {
                const price = parseFloat(priceInput?.value) || 25000;
                updateAutoFields(formId, price);
            });
        }
    }
}

function toggleAdvanced(formId) {
    const toggle = document.querySelector(`#${formId} .advanced-toggle`);
    const content = document.getElementById(`${formId}-advanced`);
    
    toggle.classList.toggle('open');
    content.classList.toggle('show');
}

function updateCompareButton() {
    const btn = document.getElementById('compareBtn');
    const hasOptionA = state.optionA.type !== null;
    const hasOptionB = state.optionB.type !== null;
    
    btn.disabled = !(hasOptionA && hasOptionB);
}

// ========== Data Collection ==========
function collectFormData(formId) {
    const type = state[`option${formId.replace('form', '')}`].type;
    const data = { type };
    
    // Get all inputs from the form
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input');
    
    inputs.forEach(input => {
        const key = input.id.replace(`${formId}-`, '');
        if (input.type === 'checkbox') {
            data[key] = input.checked;
        } else if (input.type === 'radio') {
            if (input.checked) {
                data['condition'] = input.value;
            }
        } else if (input.value !== '') {
            data[key] = parseFloat(input.value);
        }
    });
    
    // For used vehicles, ensure initial mileage is captured
    if (data.condition === 'used' && !data['initial-mileage']) {
        data['initial-mileage'] = 0;
    }
    
    // Calculate auto values if not provided
    if (!data.insurance && data.price) {
        const rate = (type === 'lld' || type === 'loa') ? DEFAULTS.insurance.leased : DEFAULTS.insurance.owned;
        data.insurance = data.price * rate;
    }
    
    return data;
}

// ========== Calculation Functions ==========
function calculateProgressiveMaintenance(vehiclePrice, years, annualMileage, initialMileage = 0) {
    // Progressive maintenance cost based on total accumulated mileage
    // Formula: base_rate × (1 + (total_km / 100000) × multiplier)
    const baseRate = 0.018; // 1.8% of vehicle price per year at 0 km (realistic maintenance costs)
    const multiplier = 0.4; // Increases cost by 40% per 100,000 km
    
    let totalMaintenanceCost = 0;
    let currentMileage = initialMileage;
    
    for (let year = 1; year <= years; year++) {
        currentMileage += annualMileage;
        const mileageImpact = (currentMileage / 100000) * multiplier;
        const yearlyRate = baseRate * (1 + mileageImpact);
        const yearlyCost = vehiclePrice * yearlyRate;
        totalMaintenanceCost += yearlyCost;
    }
    
    return totalMaintenanceCost;
}

function calculateDepreciation(initialPrice, years, mileagePerYear = DEFAULTS.mileage.annual) {
    let value = initialPrice;
    
    for (let year = 1; year <= years; year++) {
        let rate;
        if (year === 1) rate = DEFAULTS.depreciation[0].rate;
        else if (year === 2) rate = DEFAULTS.depreciation[1].rate;
        else if (year <= 7) rate = DEFAULTS.depreciation[2].rate;
        else rate = DEFAULTS.depreciation[3].rate;
        
        value *= (1 - rate);
    }
    
    // Apply mileage impact
    const totalMileage = mileagePerYear * years;
    const averageMileage = DEFAULTS.mileage.annual * years;
    const excessMileage = Math.max(0, totalMileage - averageMileage);
    const mileageImpact = Math.floor(excessMileage / 10000) * DEFAULTS.mileage.depreciationImpact;
    
    value *= (1 - mileageImpact);
    
    return Math.max(value, initialPrice * 0.1); // Minimum 10% of initial value
}

function calculateLoanPayment(principal, annualRate, months) {
    const monthlyRate = annualRate / 100 / 12;
    if (monthlyRate === 0) return principal / months;
    
    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return payment;
}

function calculateScenario(data, years, loaBuyout = true) {
    const result = {
        totalPaid: 0,
        residualValue: 0,
        netCost: 0,
        breakdown: {}
    };
    
    const monthsInScenario = Math.min(years * 12, data.duration || 999999);
    const yearsInScenario = monthsInScenario / 12;
    
    switch (data.type) {
        case 'cash':
            result.totalPaid = data.price + (data.registration || 0);
            result.totalPaid += (data.insurance || 0) * years;
            
            // Calculate progressive maintenance based on actual mileage
            const maintenanceCash = calculateProgressiveMaintenance(
                data.price, 
                years, 
                data.mileage || DEFAULTS.mileage.annual,
                data['initial-mileage'] || 0
            );
            result.totalPaid += maintenanceCash;
            
            result.residualValue = calculateDepreciation(data.price, years, data.mileage || DEFAULTS.mileage.annual);
            result.breakdown = {
                purchase: data.price,
                insurance: (data.insurance || 0) * years,
                maintenance: maintenanceCash,
                registration: data.registration || 0
            };
            break;
            
        case 'loan':
            const loanAmount = data.price - data.downpayment;
            const monthlyPayment = calculateLoanPayment(loanAmount, data.rate, data.duration);
            const totalLoanPayments = monthlyPayment * monthsInScenario;
            
            result.totalPaid = data.downpayment + totalLoanPayments + (data.fees || 0) + (data.registration || 0);
            result.totalPaid += (data.insurance || 0) * years;
            
            // Calculate progressive maintenance based on actual mileage
            const maintenanceLoan = calculateProgressiveMaintenance(
                data.price, 
                years, 
                data.mileage || DEFAULTS.mileage.annual,
                data['initial-mileage'] || 0
            );
            result.totalPaid += maintenanceLoan;
            
            result.residualValue = calculateDepreciation(data.price, years, data.mileage || DEFAULTS.mileage.annual);
            result.breakdown = {
                downpayment: data.downpayment,
                loanPayments: totalLoanPayments,
                insurance: (data.insurance || 0) * years,
                maintenance: maintenanceLoan,
                fees: (data.fees || 0) + (data.registration || 0)
            };
            break;
            
        case 'lld':
            const monthlyLLD = data.monthly || 0;
            const downpaymentLLD = data.downpayment || 0;
            // Operating Lease is continuous: pay for the entire scenario duration (contracts renew automatically)
            const totalMonthsLLD = years * 12;
            const totalMonthlyPayments = monthlyLLD * totalMonthsLLD;
            
            result.totalPaid = downpaymentLLD + totalMonthlyPayments;
            
            // Insurance is typically NOT included in operating leases, add it separately
            // Maintenance is included in operating lease contracts
            const insuranceLLD = (data.insurance || 0) * years;
            const maintenanceLLD = 0; // Always included in operating lease
            result.totalPaid += maintenanceLLD;
            
            // Calculate mileage penalties (applied at each contract renewal)
            const actualMileage = (data['actual-mileage'] || data['mileage-limit']) * years;
            const allowedMileage = (data['mileage-limit'] || DEFAULTS.mileage.annual) * years;
            const excessKm = Math.max(0, actualMileage - allowedMileage);
            const mileagePenalty = excessKm * DEFAULTS.mileage.penaltyRate;
            
            result.totalPaid += mileagePenalty;
            result.totalPaid += (data['return-fees'] || 0);
            
            result.residualValue = 0; // No ownership
            result.breakdown = {
                downpayment: downpaymentLLD,
                monthlyPayments: totalMonthlyPayments,
                insurance: insuranceLLD,
                maintenance: maintenanceLLD,
                mileagePenalty: mileagePenalty,
                returnFees: data['return-fees'] || 0
            };
            break;
            
        case 'loa':
            const monthlyLOA = data.monthly || 0;
            const downpaymentLOA = data.downpayment || 0;
            const leaseDurationMonths = data.duration || 36;
            const leaseDurationYears = leaseDurationMonths / 12;
            const totalMonthlyPaymentsLOA = monthlyLOA * monthsInScenario;
            
            result.totalPaid = downpaymentLOA + totalMonthlyPaymentsLOA;
            
            // During the lease period:
            // - Insurance is typically NOT included (paid separately by lessee)
            // - Maintenance is included in lease-to-own contracts
            let insuranceLOA = 0;
            let maintenanceLOA = 0;
            
            if (years > leaseDurationYears && monthsInScenario >= leaseDurationMonths && loaBuyout) {
                // User bought the vehicle
                // Add insurance for the ENTIRE period (lease + ownership)
                insuranceLOA = (data.insurance || 0) * years;
                // Add maintenance only for the OWNERSHIP period after buyout
                const ownershipYears = years - leaseDurationYears;
                maintenanceLOA = calculateProgressiveMaintenance(
                    data.price,
                    ownershipYears,
                    data['actual-mileage'] || DEFAULTS.mileage.annual,
                    (data['actual-mileage'] || DEFAULTS.mileage.annual) * leaseDurationYears // Start mileage after lease
                );
            } else {
                // Scenario ends during lease period or vehicle returned
                // Add insurance for the entire duration
                insuranceLOA = (data.insurance || 0) * years;
                // Maintenance is included in lease-to-own
                maintenanceLOA = 0;
            }
            
            result.totalPaid += insuranceLOA;
            result.totalPaid += maintenanceLOA;
            
            // Calculate mileage penalties (only during lease period)
            const leaseYears = Math.min(yearsInScenario, leaseDurationYears);
            const actualMileageLOA = (data['actual-mileage'] || data['mileage-limit']) * leaseYears;
            const allowedMileageLOA = (data['mileage-limit'] || DEFAULTS.mileage.annual) * leaseYears;
            const excessKmLOA = Math.max(0, actualMileageLOA - allowedMileageLOA);
            const mileagePenaltyLOA = excessKmLOA * DEFAULTS.mileage.penaltyRate;
            
            result.totalPaid += mileagePenaltyLOA;
            
            // If scenario is at or beyond lease end, consider buyout option
            if (monthsInScenario >= leaseDurationMonths) {
                // Check if user buys or returns the vehicle
                if (loaBuyout) {
                    // User buys the vehicle
                    result.totalPaid += data.buyout;
                    
                    // Calculate residual value based on the ACTUAL vehicle age
                    result.residualValue = calculateDepreciation(data.price, years, data['actual-mileage'] || DEFAULTS.mileage.annual);
                } else {
                    // User returns the vehicle - no buyout cost, no residual value
                    result.residualValue = 0;
                }
            } else {
                // Scenario ends before lease end - no residual value, return the vehicle
                result.residualValue = 0;
            }
            
            result.breakdown = {
                downpayment: downpaymentLOA,
                monthlyPayments: totalMonthlyPaymentsLOA,
                insurance: insuranceLOA,
                maintenance: maintenanceLOA,
                mileagePenalty: mileagePenaltyLOA,
                buyout: (monthsInScenario >= leaseDurationMonths && loaBuyout) ? data.buyout : 0
            };
            break;
    }
    
    result.netCost = result.totalPaid - result.residualValue;
    
    return result;
}

// ========== Comparison & Display ==========
function performComparison() {
    const dataA = collectFormData('formA');
    const dataB = collectFormData('formB');
    
    state.optionA.data = dataA;
    state.optionB.data = dataB;
    
    const results = {
        scenarios: []
    };
    
    DEFAULTS.scenarios.forEach(years => {
        const scenario = { years, options: [] };
        
        // Option A
        if (dataA.type === 'loa') {
            // Lease-to-Own: Only show buy scenario (keeping the vehicle makes sense for comparison)
            scenario.options.push({
                name: `Option A - ${getPaymentTypeName(dataA.type)}`,
                result: calculateScenario(dataA, years, true),
                id: 'A'
            });
        } else {
            scenario.options.push({
                name: `Option A - ${getPaymentTypeName(dataA.type)}`,
                result: calculateScenario(dataA, years),
                id: 'A'
            });
        }
        
        // Option B
        if (dataB.type === 'loa') {
            // Lease-to-Own: Only show buy scenario (keeping the vehicle makes sense for comparison)
            scenario.options.push({
                name: `Option B - ${getPaymentTypeName(dataB.type)}`,
                result: calculateScenario(dataB, years, true),
                id: 'B'
            });
        } else {
            scenario.options.push({
                name: `Option B - ${getPaymentTypeName(dataB.type)}`,
                result: calculateScenario(dataB, years),
                id: 'B'
            });
        }
        
        // Find winner (lowest net cost)
        scenario.winner = scenario.options.reduce((min, opt) => 
            opt.result.netCost < min.result.netCost ? opt : min
        );
        
        results.scenarios.push(scenario);
    });
    
    displayResults(results);
}

function displayResults(results) {
    const resultsSection = document.getElementById('results');
    resultsSection.style.display = 'block';
    
    // Display each scenario
    results.scenarios.forEach(scenario => {
        const container = document.getElementById(`scenario${scenario.years}`);
        container.innerHTML = generateScenarioHTML(scenario);
    });
    
    // Generate detailed breakdown
    generateDetailedBreakdown(results);
    
    // Prepare chart data
    prepareChartData(results);
    
    // Scroll to results after content is rendered
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

function generateScenarioHTML(scenario) {
    const formatCurrency = (value) => `€${Math.round(value).toLocaleString()}`;
    
    let html = '';
    
    // Calculate savings compared to worst option
    const costs = scenario.options.map(opt => opt.result.netCost);
    const bestCost = Math.min(...costs);
    const worstCost = Math.max(...costs);
    const savings = worstCost - bestCost;
    
    // Display winner banner first (if there's a clear winner)
    if (savings >= 1) {
        html += `
            <div class="result-winner-banner">
                <div class="winner-title">${t('breakdown.bestChoice')}</div>
                <div class="winner-option">${scenario.winner.name}</div>
                <div class="winner-savings">${t('breakdown.save')} ${formatCurrency(savings)}</div>
            </div>
        `;
    } else {
        html += `
            <div class="result-winner-banner" style="background: linear-gradient(135deg, rgba(107, 140, 174, 0.1), rgba(107, 140, 174, 0.15));">
                <div class="winner-option">${t('breakdown.bothEquivalent')}</div>
            </div>
        `;
    }
    
    // Display all options with primary info prominent
    scenario.options.forEach(option => {
        const isWinner = option.id === scenario.winner.id && savings >= 1;
        html += `
            <div class="result-item ${isWinner ? 'winner' : ''}">
                ${isWinner ? `<div class="best-choice-badge">${t('breakdown.bestChoice')}</div>` : ''}
                <div class="result-main">
                    <div class="result-option-name">${option.name}</div>
                    <div class="result-cost-display">
                        <div class="result-cost-label">${t('compare.totalCost')}</div>
                        <div class="result-net-cost">${formatCurrency(option.result.netCost)}</div>
                    </div>
                </div>
                <details class="result-details">
                    <summary class="result-details-toggle">${t('breakdown.details')}</summary>
                    <div class="result-secondary">
                        <div class="secondary-item">
                            <span class="secondary-label">${t('breakdown.totalPaid')}</span>
                            <span class="secondary-value">${formatCurrency(option.result.totalPaid)}</span>
                        </div>
                        <div class="secondary-item">
                            <span class="secondary-label">${t('breakdown.vehicleValue')}</span>
                            <span class="secondary-value">${formatCurrency(option.result.residualValue)}</span>
                        </div>
                        <div class="secondary-note">${t('breakdown.totalCostNote')}</div>
                    </div>
                </details>
            </div>
        `;
    });
    
    return html;
}

function generateDetailedBreakdown(results) {
    const container = document.getElementById('detailedBreakdown');
    const formatCurrency = (value) => `€${Math.round(value).toLocaleString()}`;
    
    let html = `<h3 style="margin-bottom: 1rem; color: var(--primary-color);">${t('breakdown.costBreakdownByScenario')}</h3>`;
    
    results.scenarios.forEach(scenario => {
        html += `
            <h4 style="margin: 1.5rem 0 0.5rem; color: var(--text-primary);">${scenario.years} ${t('breakdown.years')}</h4>
            <table class="breakdown-table">
                <thead>
                    <tr>
                        <th>${t('breakdown.category')}</th>
        `;
        
        // Add column headers for all options
        scenario.options.forEach(option => {
            html += `<th>${option.name}</th>`;
        });
        
        html += `
                    </tr>
                </thead>
                <tbody>
        `;
        
        // Combine all breakdown keys from all options
        const allKeys = new Set();
        scenario.options.forEach(option => {
            Object.keys(option.result.breakdown).forEach(key => allKeys.add(key));
        });
        
        // Function to translate breakdown category names
        const translateBreakdownKey = (key) => {
            const keyMap = {
                'monthlyPayments': 'breakdown.monthlyPayments',
                'loanPayments': 'breakdown.monthlyPayments',
                'insurance': 'breakdown.insurance',
                'maintenance': 'breakdown.maintenance',
                'mileagePenalty': 'breakdown.mileagePenalty',
                'returnFees': 'breakdown.returnFees',
                'buyout': 'breakdown.buyout',
                'downPayment': 'breakdown.downPayment',
                'downpayment': 'breakdown.downPayment',
                'loanFees': 'breakdown.loanFees',
                'fees': 'breakdown.loanFees',
                'registrationFees': 'breakdown.registrationFees',
                'registration': 'breakdown.registrationFees',
                'purchase': 'breakdown.downPayment'
            };
            return keyMap[key] ? t(keyMap[key]) : key.replace(/([A-Z])/g, ' $1').trim();
        };
        
        // Display each breakdown category
        allKeys.forEach(key => {
            html += `
                <tr>
                    <td style="text-transform: capitalize;">${translateBreakdownKey(key)}</td>
            `;
            
            scenario.options.forEach(option => {
                const value = option.result.breakdown[key] || 0;
                html += `<td>${formatCurrency(value)}</td>`;
            });
            
            html += `</tr>`;
        });
        
        // Total Paid row
        html += `
                    <tr style="font-weight: 600; background: var(--background);">
                        <td>${t('breakdown.totalPaid')}</td>
        `;
        scenario.options.forEach(option => {
            html += `<td>${formatCurrency(option.result.totalPaid)}</td>`;
        });
        html += `</tr>`;
        
        // Residual Value row
        html += `
                    <tr style="font-weight: 600; background: var(--background);">
                        <td>${t('breakdown.residualValue')}</td>
        `;
        scenario.options.forEach(option => {
            html += `<td>${formatCurrency(option.result.residualValue)}</td>`;
        });
        html += `</tr>`;
        
        // Net Cost row
        html += `
                    <tr style="font-weight: 700; background: var(--primary-color); color: white;">
                        <td>${t('breakdown.netCost')}</td>
        `;
        scenario.options.forEach(option => {
            html += `<td>${formatCurrency(option.result.netCost)}</td>`;
        });
        html += `</tr>`;
        
        html += `
                </tbody>
            </table>
        `;
    });
    
    container.innerHTML = html;
}

function getPaymentTypeName(type) {
    const names = {
        cash: t('paymentTypes.cash'),
        loan: t('paymentTypes.loan'),
        lld: t('paymentTypes.lld'),
        loa: t('paymentTypes.loa')
    };
    return names[type] || type;
}

// ========== Charts ==========
function prepareChartData(results) {
    const colors = [
        { bg: 'rgba(107, 140, 174, 0.6)', border: 'rgba(107, 140, 174, 1)' },
        { bg: 'rgba(143, 163, 184, 0.6)', border: 'rgba(143, 163, 184, 1)' },
        { bg: 'rgba(126, 181, 166, 0.6)', border: 'rgba(126, 181, 166, 1)' },
        { bg: 'rgba(232, 168, 124, 0.6)', border: 'rgba(232, 168, 124, 1)' }
    ];
    
    const datasets = [];
    const firstScenario = results.scenarios[0];
    
    firstScenario.options.forEach((option, index) => {
        datasets.push({
            label: option.name,
            data: results.scenarios.map(scenario => {
                const matchingOption = scenario.options.find(opt => opt.id === option.id);
                return matchingOption ? matchingOption.result.netCost : 0;
            }),
            backgroundColor: colors[index % colors.length].bg,
            borderColor: colors[index % colors.length].border,
            borderWidth: 2
        });
    });
    
    const chartData = {
        labels: results.scenarios.map(s => `${s.years} ${t('breakdown.years')}`),
        datasets: datasets
    };
    
    window.comparisonChartData = chartData;
}

function toggleCharts() {
    const chartsSection = document.getElementById('chartsSection');
    const toggleBtn = document.getElementById('toggleCharts');
    
    if (chartsSection.style.display === 'none') {
        chartsSection.style.display = 'block';
        toggleBtn.textContent = t('compare.hideCharts');
        renderChart();
    } else {
        chartsSection.style.display = 'none';
        toggleBtn.textContent = t('compare.showCharts');
    }
}

function renderChart() {
    if (!window.comparisonChartData) return;
    
    const ctx = document.getElementById('comparisonChart').getContext('2d');
    
    if (chartInstance) {
        chartInstance.destroy();
    }
    
    // Cost Comparison Chart (Horizontal)
    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: window.comparisonChartData,
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: t('breakdown.netCostByDuration'),
                    font: { size: 14, weight: 'bold' },
                    padding: { top: 5, bottom: 10 }
                },
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        font: { size: 11 },
                        padding: 8,
                        boxWidth: 12
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': €' + context.parsed.x.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '€' + (value/1000).toFixed(0) + 'k';
                        },
                        font: { size: 10 }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                y: {
                    ticks: {
                        font: { size: 11 }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}
// ========== SEO Meta Tags Update Function ==========
function updateMetaTags(lang) {
    const trans = translations[lang];
    if (!trans) return;
    
    // Update page title
    document.getElementById('pageTitle').textContent = trans.pageTitle || trans.header.title;
    
    // Update meta description
    const metaDesc = document.getElementById('pageDescription');
    if (metaDesc && trans.metaDescription) {
        metaDesc.setAttribute('content', trans.metaDescription);
    }
    
    // Update Open Graph tags
    const ogTitle = document.getElementById('ogTitle');
    if (ogTitle) ogTitle.setAttribute('content', trans.pageTitle || trans.header.title);
    
    const ogDesc = document.getElementById('ogDescription');
    if (ogDesc && trans.metaDescription) {
        ogDesc.setAttribute('content', trans.metaDescription);
    }
    
    // Update Twitter Card tags
    const twitterTitle = document.getElementById('twitterTitle');
    if (twitterTitle) twitterTitle.setAttribute('content', trans.pageTitle || trans.header.title);
    
    const twitterDesc = document.getElementById('twitterDescription');
    if (twitterDesc && trans.metaDescription) {
        twitterDesc.setAttribute('content', trans.metaDescription);
    }
    
    // Update lang attribute
    document.documentElement.lang = lang;
    
    // Update locale for Open Graph
    const localeMap = {
        'en': 'en_US',
        'es': 'es_ES',
        'fr': 'fr_FR',
        'zh': 'zh_CN',
        'hi': 'hi_IN',
        'ar': 'ar_SA',
        'bn': 'bn_BD',
        'ru': 'ru_RU',
        'pt': 'pt_BR',
        'id': 'id_ID'
    };
    
    const ogLocale = document.getElementById('ogLocale');
    if (ogLocale && localeMap[lang]) {
        ogLocale.setAttribute('content', localeMap[lang]);
    }
    
    // Update intro text
    const introText = document.querySelector('.intro-text');
    if (introText && trans.introText) {
        introText.textContent = trans.introText;
    }
}