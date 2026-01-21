// ===================================
// 歯科開業事業計画書作成ツール
// Dental Clinic Business Plan Generator
// ===================================

// ===================================
// Constants & Master Data
// ===================================

const USEFUL_LIFE_MASTER = {
    '建物附属設備（C工事）': 15,
    '建物（建築）': 22,
    '看板': 10,
    'チェア': 7,
    'レントゲン・CT': 6,
    '滅菌機': 6,
    'マイクロ': 6,
    '口腔内スキャナー': 6,
    '機械室': 6,
    '小機械': 5,
    'レセコン': 6,
    'レーザー': 6,
    '自動精算機': 5,
    '什器備品': 5,
    '家電': 5,
    'HP・予約システム': 5,
    '歯科医師会入会金': 5,
    '営業権': 5,
};

// Default Investment Items
const DEFAULT_INVESTMENT_ITEMS = {
    buildingEquipment: [
        { id: 'c_work', description: 'C工事（内装工事）', unitPrice: 850000, quantity: 30, unit: '坪', usefulLife: 15, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'b_work', description: 'B工事', unitPrice: 2000000, quantity: 1, unit: '式', usefulLife: 15, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'sign', description: '看板（院内サイン含む）', unitPrice: 2000000, quantity: 1, unit: '式', usefulLife: 10, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
    ],
    medicalEquipment: [
        { id: 'chair', description: 'チェア', unitPrice: 3500000, quantity: 3, unit: '台', usefulLife: 7, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'xray_ct', description: 'レントゲン+CT', unitPrice: 13000000, quantity: 1, unit: '式', usefulLife: 6, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'sterilizer', description: '滅菌機（クラスB）', unitPrice: 1000000, quantity: 1, unit: '式', usefulLife: 6, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'micro', description: 'マイクロスコープ', unitPrice: 5000000, quantity: 1, unit: '式', usefulLife: 6, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'scanner', description: '口腔内スキャナー', unitPrice: 6000000, quantity: 1, unit: '式', usefulLife: 6, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'machine_room', description: '機械室（口腔外バキューム含む）', unitPrice: 4000000, quantity: 1, unit: '式', usefulLife: 6, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'small_equipment', description: '小機械', unitPrice: 2500000, quantity: 1, unit: '式', usefulLife: 5, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'rececom', description: 'レセコン', unitPrice: 3500000, quantity: 1, unit: '台', usefulLife: 6, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'payment_machine', description: '自動精算機', unitPrice: 3500000, quantity: 1, unit: '台', usefulLife: 5, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
    ],
    otherEquipment: [
        { id: 'furniture', description: 'その他什器備品', unitPrice: 1000000, quantity: 1, unit: '式', usefulLife: 5, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'appliance', description: '家電', unitPrice: 1000000, quantity: 1, unit: '式', usefulLife: 5, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
    ],
    software: [
        { id: 'hp_system', description: 'HP・予約システム初期費用', unitPrice: 1500000, quantity: 1, unit: '式', usefulLife: 5, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
        { id: 'dental_association', description: '歯科医師会入会金', unitPrice: 1200000, quantity: 1, unit: '式', usefulLife: 5, isFinancedByLoan: true, isCapitalized: true, isTaxIncluded: false },
    ],
    deposits: [
        { id: 'tenant_deposit', description: '建物保証金', unitPrice: 690000, quantity: 6, unit: 'カ月', usefulLife: 0, isFinancedByLoan: true, isCapitalized: false, isTaxIncluded: false },
        { id: 'tenant_key_money', description: 'テナント礼金', unitPrice: 690000, quantity: 1, unit: 'カ月', usefulLife: 0, isFinancedByLoan: true, isCapitalized: false, isTaxIncluded: false },
    ],
    openingExpenses: [
        { id: 'advance_rent', description: '前家賃', unitPrice: 759000, quantity: 4, unit: 'ヶ月', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: true },
        { id: 'broker', description: '不動産仲介料', unitPrice: 759000, quantity: 1, unit: '式', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: true },
        { id: 'guarantor', description: '保証委託料', unitPrice: 759000, quantity: 1, unit: '式', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: true },
        { id: 'uniform', description: 'ユニフォーム', unitPrice: 200000, quantity: 1, unit: '式', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: false },
        { id: 'recruitment', description: '採用媒体掲載費用', unitPrice: 500000, quantity: 1, unit: '式', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: false },
        { id: 'open_event', description: '内覧会', unitPrice: 1900000, quantity: 1, unit: '式', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: false },
        { id: 'materials', description: '資材（名刺、診察券、チラシ）', unitPrice: 200000, quantity: 1, unit: '式', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: false },
        { id: 'logo', description: 'ロゴ', unitPrice: 50000, quantity: 1, unit: '個', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: false },
        { id: 'initial_materials', description: '初期材料費', unitPrice: 3000000, quantity: 1, unit: '式', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: false },
        { id: 'reserve', description: '予備費・雑費', unitPrice: 500000, quantity: 1, unit: '式', usefulLife: 0, isFinancedByLoan: false, isCapitalized: false, isTaxIncluded: false },
    ],
};

// Monthly holiday counts (approximate)
const MONTHLY_HOLIDAYS = {
    1: 3, 2: 1, 3: 2, 4: 1, 5: 3, 6: 0,
    7: 1, 8: 1, 9: 2, 10: 2, 11: 2, 12: 1
};

const MONTHLY_SUNDAYS = {
    1: 4, 2: 4, 3: 5, 4: 4, 5: 4, 6: 5,
    7: 4, 8: 4, 9: 4, 10: 4, 11: 5, 12: 4
};

const MONTHLY_DAYS = {
    1: 31, 2: 28, 3: 31, 4: 30, 5: 31, 6: 30,
    7: 31, 8: 31, 9: 30, 10: 31, 11: 30, 12: 31
};

// ===================================
// Application State
// ===================================

let state = {
    // Investment data by category
    investmentItems: {
        buildingEquipment: [],
        medicalEquipment: [],
        otherEquipment: [],
        software: [],
        deposits: [],
        openingExpenses: [],
    },

    // Calculation results
    results: {
        monthlyData: [],      // 180 months of data
        yearlyData: [],       // 15 years of data
        loanSchedule: [],
        depreciationSchedule: [],
        cashFlowData: [],
    },

    // Charts
    charts: {},

    // View state
    currentTab: 'dashboard',
    resultsView: 'monthly',
    displayYear: 1,
};

// ===================================
// Initialization
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Initialize investment items with defaults
    initializeInvestmentItems();

    // Set up tab navigation
    setupTabNavigation();

    // Set up event listeners
    setupEventListeners();

    // Update rent calculation
    updateRentCalculation();

    // Initial calculation
    calculateAll();
}

function initializeInvestmentItems() {
    Object.keys(DEFAULT_INVESTMENT_ITEMS).forEach(category => {
        state.investmentItems[category] = JSON.parse(JSON.stringify(DEFAULT_INVESTMENT_ITEMS[category]));
        renderInvestmentTable(category);
    });
    updateInvestmentTotals();
}

function setupTabNavigation() {
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.dataset.tab;
            switchTab(tabId);
        });
    });
}

function switchTab(tabId) {
    // Update nav tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.tab === tabId);
    });

    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.toggle('active', content.id === `tab-${tabId}`);
    });

    state.currentTab = tabId;

    // Render charts if charts tab
    if (tabId === 'charts') {
        renderAllCharts();
    } else if (tabId === 'dashboard') {
        renderDashboardCharts();
        updateDashboardSummary();
    } else if (tabId === 'results') {
        updateResultsDisplay();
    }
}

function setupEventListeners() {
    // Form inputs - debounced recalculation
    const formInputs = document.querySelectorAll('input, select');
    let debounceTimer;

    formInputs.forEach(input => {
        input.addEventListener('change', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                if (input.closest('#tab-investment') || input.id === 'floorSpace' || input.id === 'rentPerTsubo') {
                    updateRentCalculation();
                    updateInvestmentTotals();
                }
                calculateAll();
            }, 300);
        });
    });
}

// ===================================
// Data Collection Functions
// ===================================

function collectPremiseConditions() {
    const schedule = {};
    ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', 'hol'].forEach(day => {
        schedule[day] = {
            morning: document.getElementById(`schedule-${day}-am`)?.checked || false,
            afternoon: document.getElementById(`schedule-${day}-pm`)?.checked || false,
        };
    });

    return {
        clinicType: document.getElementById('clinicType').value,
        businessStartYear: parseInt(document.getElementById('businessStartYear').value),
        businessStartMonth: parseInt(document.getElementById('businessStartMonth').value),
        operatingSchedule: schedule,
        regularHolidays: parseInt(document.getElementById('regularHolidays').value) || 1,
        yearEndHolidays: parseInt(document.getElementById('yearEndHolidays').value) || 5,
        loanConditions: {
            equipmentLoan: {
                amount: parseInt(document.getElementById('equipmentLoanAmount').value) * 10000,
                interestRate: parseFloat(document.getElementById('equipmentLoanRate').value) / 100,
                defermentPeriod: parseInt(document.getElementById('equipmentLoanDeferment').value),
                repaymentYears: parseInt(document.getElementById('equipmentLoanYears').value),
            },
            workingCapitalLoan: {
                amount: parseInt(document.getElementById('workingLoanAmount').value) * 10000,
                interestRate: parseFloat(document.getElementById('workingLoanRate').value) / 100,
                defermentPeriod: parseInt(document.getElementById('workingLoanDeferment').value),
                repaymentYears: parseInt(document.getElementById('workingLoanYears').value),
            },
            relativeLoan: document.getElementById('hasRelativeLoan')?.checked ? {
                amount: parseInt(document.getElementById('relativeLoanAmount')?.value || 0) * 10000,
                interestRate: parseFloat(document.getElementById('relativeLoanRate')?.value || 0) / 100,
                defermentPeriod: parseInt(document.getElementById('relativeLoanDeferment')?.value || 0),
                repaymentYears: parseInt(document.getElementById('relativeLoanYears')?.value || 10),
            } : null,
        },
        equityCapital: parseInt(document.getElementById('equityCapital').value) * 10000,
    };
}

function collectRevenueSettings() {
    return {
        // General dentistry
        insuranceDailyPatients: parseFloat(document.getElementById('insuranceDailyPatients').value) || 10,
        insuranceUnitPrice: parseInt(document.getElementById('insuranceUnitPrice').value) || 7000,
        patientLimit: parseInt(document.getElementById('patientLimit').value) || 40,
        patientGrowthRate: parseFloat(document.getElementById('patientGrowthRate').value) || 1,
        selfPayRatio: parseFloat(document.getElementById('selfPayRatio').value) / 100 || 0.2,
        selfPayUnitPrice: parseInt(document.getElementById('selfPayUnitPrice').value) || 100000,

        // Orthodontics
        generalOrthoPrice: parseInt(document.getElementById('generalOrthoPrice')?.value) || 990000,
        generalOrthoCount: parseInt(document.getElementById('generalOrthoCount')?.value) || 2,
        childOrthoPrice: parseInt(document.getElementById('childOrthoPrice')?.value) || 550000,
        childOrthoCount: parseInt(document.getElementById('childOrthoCount')?.value) || 3,
        invisalignPrice: parseInt(document.getElementById('invisalignPrice')?.value) || 1100000,
        invisalignCount: parseInt(document.getElementById('invisalignCount')?.value) || 1,
        lingualOrthoPrice: parseInt(document.getElementById('lingualOrthoPrice')?.value) || 1430000,
        lingualOrthoCount: parseInt(document.getElementById('lingualOrthoCount')?.value) || 0,
        adjustmentFee: parseInt(document.getElementById('adjustmentFee')?.value) || 5500,
        adjustmentCount: parseInt(document.getElementById('adjustmentCount')?.value) || 20,
    };
}

function collectCostRatios() {
    return {
        insuranceMaterialRate: parseFloat(document.getElementById('insuranceMaterialRate').value) / 100 || 0.15,
        selfPayMaterialRate: parseFloat(document.getElementById('selfPayMaterialRate').value) / 100 || 0.20,
        generalOrthoMaterialRate: parseFloat(document.getElementById('generalOrthoMaterialRate')?.value) / 100 || 0.10,
        childOrthoMaterialRate: parseFloat(document.getElementById('childOrthoMaterialRate')?.value) / 100 || 0.10,
        invisalignMaterialRate: parseFloat(document.getElementById('invisalignMaterialRate')?.value) / 100 || 0.30,
        lingualOrthoMaterialRate: parseFloat(document.getElementById('lingualOrthoMaterialRate')?.value) / 100 || 0.30,
        adjustmentMaterialRate: parseFloat(document.getElementById('adjustmentMaterialRate')?.value) / 100 || 0.20,
    };
}

function collectStaffSettings() {
    return {
        fullTimeDHSalary: parseInt(document.getElementById('fullTimeDHSalary').value) || 350000,
        fullTimeDHCount: parseInt(document.getElementById('fullTimeDHCount').value) || 1,
        partTimeDHSalary: parseInt(document.getElementById('partTimeDHSalary').value) || 175000,
        partTimeDHCount: parseInt(document.getElementById('partTimeDHCount').value) || 1,
        dhRaiseRate: parseFloat(document.getElementById('dhRaiseRate').value) / 100 || 0.01,

        fullTimeStaffSalary: parseInt(document.getElementById('fullTimeStaffSalary').value) || 250000,
        fullTimeStaffCount: parseInt(document.getElementById('fullTimeStaffCount').value) || 1,
        partTimeStaffSalary: parseInt(document.getElementById('partTimeStaffSalary').value) || 125000,
        partTimeStaffCount: parseInt(document.getElementById('partTimeStaffCount').value) || 1,
        staffRaiseRate: parseFloat(document.getElementById('staffRaiseRate').value) / 100 || 0.01,

        fullTimeDrSalary: parseInt(document.getElementById('fullTimeDrSalary')?.value) || 600000,
        fullTimeDrCount: parseInt(document.getElementById('fullTimeDrCount')?.value) || 0,
        partTimeDrSalary: parseInt(document.getElementById('partTimeDrSalary')?.value) || 300000,
        partTimeDrCount: parseInt(document.getElementById('partTimeDrCount')?.value) || 0,
        drRaiseRate: parseFloat(document.getElementById('drRaiseRate')?.value) / 100 || 0.01,

        socialInsuranceRate: parseFloat(document.getElementById('socialInsuranceRate').value) / 100 || 0.15,
        laborInsuranceRate: parseFloat(document.getElementById('laborInsuranceRate').value) / 100 || 0.0125,
        bonusMonths: parseFloat(document.getElementById('bonusMonths').value) || 2,
    };
}

function collectFixedExpenses() {
    const floorSpace = parseFloat(document.getElementById('floorSpace').value) || 30;
    const rentPerTsubo = parseInt(document.getElementById('rentPerTsubo').value) || 23000;
    const monthlyRent = floorSpace * rentPerTsubo;
    const monthlyRentWithTax = Math.round(monthlyRent * 1.1);

    return {
        taxAccountantFee: parseInt(document.getElementById('taxAccountantFee').value) || 55000,
        socialInsuranceExpertFee: parseInt(document.getElementById('socialInsuranceExpertFee').value) || 38500,
        receiptSystemLease: parseInt(document.getElementById('receiptSystemLease').value) || 50000,
        reservationSystemFee: parseInt(document.getElementById('reservationSystemFee').value) || 66000,

        rent: monthlyRentWithTax,
        parking: parseInt(document.getElementById('parking').value) || 50000,
        breakRoom: parseInt(document.getElementById('breakRoom').value) || 0,
        securityFee: parseInt(document.getElementById('securityFee').value) || 20000,

        researchFee: parseInt(document.getElementById('researchFee').value) || 10000,
        trainingFee: parseInt(document.getElementById('trainingFee').value) || 10000,
        welfareFee: parseInt(document.getElementById('welfareFee').value) || 10000,
        communicationFee: parseInt(document.getElementById('communicationFee').value) || 40000,
        hpMaintenanceFee: parseInt(document.getElementById('hpMaintenanceFee').value) || 20000,
        printingFee: parseInt(document.getElementById('printingFee').value) || 5000,
        webAdFee: parseInt(document.getElementById('webAdFee').value) || 150000,
        consumablesFee: parseInt(document.getElementById('consumablesFee').value) || 40000,
        utilityFee: parseInt(document.getElementById('utilityFee').value) || 80000,
        fireInsurance: parseInt(document.getElementById('fireInsurance').value) || 5000,
        liabilityInsurance: parseInt(document.getElementById('liabilityInsurance').value) || 5000,
        entertainmentFee: parseInt(document.getElementById('entertainmentFee').value) || 50000,
        giftFee: parseInt(document.getElementById('giftFee').value) || 100000,
        wasteFee: parseInt(document.getElementById('wasteFee').value) || 30000,
        ownerCommute: parseInt(document.getElementById('ownerCommute').value) || 20000,

        ownerDrawing: parseInt(document.getElementById('ownerDrawing').value) || 800000,
    };
}

// ===================================
// Calculation Functions
// ===================================

function calculateAll() {
    const premise = collectPremiseConditions();
    const revenue = collectRevenueSettings();
    const costRatios = collectCostRatios();
    const staff = collectStaffSettings();
    const fixed = collectFixedExpenses();

    // Calculate monthly operating days
    const operatingDays = calculateMonthlyOperatingDays(premise);

    // Calculate loan schedules
    const loanSchedule = calculateLoanSchedules(premise);

    // Calculate depreciation schedule
    const depreciationSchedule = calculateDepreciationSchedule();

    // Calculate 180 months of P&L and cash flow
    const monthlyData = calculateMonthlyData(premise, revenue, costRatios, staff, fixed, operatingDays, loanSchedule, depreciationSchedule);

    // Aggregate to yearly data
    const yearlyData = aggregateToYearly(monthlyData);

    // Store results
    state.results = {
        monthlyData,
        yearlyData,
        loanSchedule,
        depreciationSchedule,
        operatingDays,
    };

    // Update displays
    updateDashboardSummary();
    updateResultsDisplay();

    if (state.currentTab === 'charts') {
        renderAllCharts();
    } else if (state.currentTab === 'dashboard') {
        renderDashboardCharts();
    }
}

function calculateMonthlyOperatingDays(premise) {
    const days = [];

    for (let month = 1; month <= 12; month++) {
        const sundays = MONTHLY_SUNDAYS[month];
        const holidays = MONTHLY_HOLIDAYS[month];
        const totalDays = MONTHLY_DAYS[month];

        // Calculate closed days based on schedule
        let closedDays = 0;

        // Sundays
        if (!premise.operatingSchedule.sun.morning && !premise.operatingSchedule.sun.afternoon) {
            closedDays += sundays;
        }

        // Holidays (approximation)
        if (!premise.operatingSchedule.hol.morning && !premise.operatingSchedule.hol.afternoon) {
            closedDays += holidays;
        }

        // Regular holidays
        closedDays += premise.regularHolidays;

        // Year-end holidays for January
        if (month === 1) {
            closedDays += premise.yearEndHolidays;
        }

        // Thursday afternoon only (approximate by reducing by 0.5 for each Thursday)
        const thursdays = Math.floor(totalDays / 7);
        if (premise.operatingSchedule.thu.morning && !premise.operatingSchedule.thu.afternoon) {
            // Half day counted as full for operating days
        }

        const operatingDays = Math.max(1, totalDays - closedDays);

        days.push({
            month,
            totalDays,
            closedDays,
            operatingDays,
        });
    }

    return days;
}

function calculateLoanSchedules(premise) {
    const schedules = [];

    // Equipment loan
    if (premise.loanConditions.equipmentLoan.amount > 0) {
        const schedule = calculateSingleLoanSchedule(
            premise.loanConditions.equipmentLoan,
            'equipment',
            2  // Loan execution 2 months after opening
        );
        schedules.push(...schedule);
    }

    // Working capital loan
    if (premise.loanConditions.workingCapitalLoan.amount > 0) {
        const schedule = calculateSingleLoanSchedule(
            premise.loanConditions.workingCapitalLoan,
            'working',
            2
        );
        schedules.push(...schedule);
    }

    // Relative loan
    if (premise.loanConditions.relativeLoan?.amount > 0) {
        const schedule = calculateSingleLoanSchedule(
            premise.loanConditions.relativeLoan,
            'relative',
            2
        );
        schedules.push(...schedule);
    }

    return schedules;
}

function calculateSingleLoanSchedule(loan, type, executionMonth) {
    const schedule = [];
    const totalMonths = 180;
    const totalRepaymentMonths = loan.repaymentYears * 12 - loan.defermentPeriod;
    const monthlyPrincipal = Math.round(loan.amount / totalRepaymentMonths);

    let balance = 0;

    for (let month = 1; month <= totalMonths; month++) {
        const isLoanStart = month === executionMonth;
        const repaymentStartMonth = executionMonth + loan.defermentPeriod;
        const isInDeferment = month < repaymentStartMonth;
        const repaymentComplete = month > executionMonth + loan.repaymentYears * 12;

        const openingBalance = balance;
        const borrowing = isLoanStart ? loan.amount : 0;

        let principalPayment = 0;
        if (!isInDeferment && !repaymentComplete && month >= repaymentStartMonth) {
            principalPayment = Math.min(monthlyPrincipal, openingBalance + borrowing);
        }

        const closingBalance = Math.max(0, openingBalance + borrowing - principalPayment);
        const avgBalance = (openingBalance + borrowing + closingBalance) / 2;
        const interestPayment = Math.round(avgBalance * loan.interestRate / 12);

        balance = closingBalance;

        schedule.push({
            month,
            type,
            openingBalance,
            borrowing,
            principalPayment,
            interestPayment,
            closingBalance,
        });
    }

    return schedule;
}

function calculateDepreciationSchedule() {
    const schedule = [];
    const categories = ['buildingEquipment', 'medicalEquipment', 'otherEquipment', 'software'];

    categories.forEach(category => {
        state.investmentItems[category].forEach(item => {
            if (item.isCapitalized && item.usefulLife > 0) {
                const amount = calculateItemAmount(item);
                const monthlyDepreciation = Math.ceil(amount / item.usefulLife / 12);
                const totalMonths = item.usefulLife * 12;

                schedule.push({
                    id: item.id,
                    description: item.description,
                    acquisitionCost: amount,
                    usefulLife: item.usefulLife,
                    monthlyDepreciation,
                    totalMonths,
                    startMonth: 1, // Starts from opening
                });
            }
        });
    });

    return schedule;
}

function calculateMonthlyData(premise, revenue, costRatios, staff, fixed, operatingDays, loanSchedule, depreciationSchedule) {
    const data = [];
    let currentPatients = revenue.insuranceDailyPatients;
    let prevInsuranceRevenue = 0;
    let prevPrevInsuranceRevenue = 0;
    let cashBalance = premise.equityCapital;

    // Add loan proceeds to initial cash
    const totalLoan = premise.loanConditions.equipmentLoan.amount +
                      premise.loanConditions.workingCapitalLoan.amount +
                      (premise.loanConditions.relativeLoan?.amount || 0);

    for (let month = 1; month <= 180; month++) {
        const calendarMonth = ((premise.businessStartMonth - 1 + month - 1) % 12) + 1;
        const yearFromStart = Math.ceil(month / 12);
        const opDays = operatingDays[calendarMonth - 1].operatingDays;

        // Revenue calculation
        let insuranceRevenue = 0;
        let selfPayRevenue = 0;
        let orthoRevenue = 0;
        let adjustmentRevenue = 0;

        if (premise.clinicType === 'general') {
            // General dentistry
            insuranceRevenue = Math.round(revenue.insuranceUnitPrice * currentPatients * opDays);
            selfPayRevenue = Math.round(insuranceRevenue * revenue.selfPayRatio / (1 - revenue.selfPayRatio));

            // Patient growth
            if (currentPatients < revenue.patientLimit) {
                currentPatients = Math.min(currentPatients + revenue.patientGrowthRate, revenue.patientLimit);
            }
        } else {
            // Orthodontics
            orthoRevenue = revenue.generalOrthoPrice * revenue.generalOrthoCount +
                          revenue.childOrthoPrice * revenue.childOrthoCount +
                          revenue.invisalignPrice * revenue.invisalignCount +
                          revenue.lingualOrthoPrice * revenue.lingualOrthoCount;
            adjustmentRevenue = revenue.adjustmentFee * revenue.adjustmentCount;
        }

        const totalRevenue = insuranceRevenue + selfPayRevenue + orthoRevenue + adjustmentRevenue;

        // Cost of sales
        let materialCost = 0;
        if (premise.clinicType === 'general') {
            materialCost = Math.round(insuranceRevenue * costRatios.insuranceMaterialRate +
                                     selfPayRevenue * costRatios.selfPayMaterialRate);
        } else {
            materialCost = Math.round(
                revenue.generalOrthoPrice * revenue.generalOrthoCount * costRatios.generalOrthoMaterialRate +
                revenue.childOrthoPrice * revenue.childOrthoCount * costRatios.childOrthoMaterialRate +
                revenue.invisalignPrice * revenue.invisalignCount * costRatios.invisalignMaterialRate +
                revenue.lingualOrthoPrice * revenue.lingualOrthoCount * costRatios.lingualOrthoMaterialRate +
                adjustmentRevenue * costRatios.adjustmentMaterialRate
            );
        }

        const grossProfit = totalRevenue - materialCost;

        // Staff costs with annual raise
        const raiseMultiplier = Math.pow(1 + staff.dhRaiseRate, yearFromStart - 1);
        const staffRaiseMultiplier = Math.pow(1 + staff.staffRaiseRate, yearFromStart - 1);
        const drRaiseMultiplier = Math.pow(1 + staff.drRaiseRate, yearFromStart - 1);

        const fullTimeDH = Math.round(staff.fullTimeDHSalary * raiseMultiplier * staff.fullTimeDHCount);
        const partTimeDH = Math.round(staff.partTimeDHSalary * raiseMultiplier * staff.partTimeDHCount);
        const fullTimeStaff = Math.round(staff.fullTimeStaffSalary * staffRaiseMultiplier * staff.fullTimeStaffCount);
        const partTimeStaff = Math.round(staff.partTimeStaffSalary * staffRaiseMultiplier * staff.partTimeStaffCount);
        const fullTimeDr = Math.round(staff.fullTimeDrSalary * drRaiseMultiplier * staff.fullTimeDrCount);
        const partTimeDr = Math.round(staff.partTimeDrSalary * drRaiseMultiplier * staff.partTimeDrCount);

        const fullTimeSalary = fullTimeDH + fullTimeStaff + fullTimeDr;
        const partTimeSalary = partTimeDH + partTimeStaff + partTimeDr;
        const totalSalary = fullTimeSalary + partTimeSalary;

        const bonusProvision = Math.round(fullTimeSalary * staff.bonusMonths / 12);
        const socialInsurance = Math.round((fullTimeSalary + bonusProvision) * staff.socialInsuranceRate);
        const laborInsurance = Math.round((totalSalary + bonusProvision) * staff.laborInsuranceRate);

        const totalPersonnelCost = totalSalary + bonusProvision + socialInsurance + laborInsurance;

        // Fixed expenses
        const commissionFees = fixed.taxAccountantFee + fixed.socialInsuranceExpertFee +
                              fixed.receiptSystemLease + fixed.reservationSystemFee;
        const facilityExpenses = fixed.rent + fixed.parking + fixed.breakRoom + fixed.securityFee;
        const researchExpenses = fixed.researchFee + fixed.trainingFee;

        // Gift fee only in June and December
        const giftThisMonth = (calendarMonth === 6 || calendarMonth === 12) ? fixed.giftFee / 2 : 0;

        const generalExpenses = fixed.welfareFee + fixed.communicationFee + fixed.hpMaintenanceFee +
                               fixed.printingFee + fixed.webAdFee + fixed.consumablesFee +
                               fixed.utilityFee + fixed.fireInsurance + fixed.liabilityInsurance +
                               fixed.entertainmentFee + giftThisMonth + fixed.wasteFee + fixed.ownerCommute;

        // Depreciation
        let depreciation = 0;
        depreciationSchedule.forEach(item => {
            if (month >= item.startMonth && month < item.startMonth + item.totalMonths) {
                depreciation += item.monthlyDepreciation;
            }
        });

        const totalOperatingExpense = totalPersonnelCost + commissionFees + facilityExpenses +
                                     researchExpenses + generalExpenses + depreciation;

        const operatingIncome = grossProfit - totalOperatingExpense;

        // Interest expense
        let interestExpense = 0;
        loanSchedule.forEach(l => {
            if (l.month === month) {
                interestExpense += l.interestPayment;
            }
        });

        const incomeBeforeTax = operatingIncome - interestExpense;
        const incomeTax = incomeBeforeTax > 0 ? Math.round(incomeBeforeTax * 0.30) : 0;
        const netIncome = incomeBeforeTax - incomeTax;

        // Cash flow
        // Loan borrowing
        let loanProceeds = 0;
        let loanRepayment = 0;
        loanSchedule.forEach(l => {
            if (l.month === month) {
                loanProceeds += l.borrowing;
                loanRepayment += l.principalPayment;
            }
        });

        // Insurance revenue collection (2 months delay)
        const insuranceCollection = prevPrevInsuranceRevenue * 0.95;
        const selfPayCollection = selfPayRevenue; // Self-pay is immediate
        const orthoCollection = orthoRevenue + adjustmentRevenue;

        const cashInflow = insuranceCollection + selfPayCollection + orthoCollection + loanProceeds;
        const cashOutflow = materialCost + totalPersonnelCost + commissionFees + facilityExpenses +
                           researchExpenses + generalExpenses + interestExpense + loanRepayment +
                           fixed.ownerDrawing + incomeTax;

        // Initial investment outflow in first month
        let investmentOutflow = 0;
        if (month === 1) {
            investmentOutflow = calculateTotalInvestment();
        }

        const netCashFlow = cashInflow - cashOutflow - investmentOutflow;
        cashBalance += netCashFlow;

        // Store previous insurance revenue for delayed collection
        prevPrevInsuranceRevenue = prevInsuranceRevenue;
        prevInsuranceRevenue = insuranceRevenue;

        data.push({
            month,
            calendarMonth,
            yearFromStart,
            operatingDays: opDays,

            // Revenue
            insuranceRevenue,
            selfPayRevenue,
            orthoRevenue,
            adjustmentRevenue,
            totalRevenue,

            // Costs
            materialCost,
            grossProfit,

            // Personnel
            fullTimeSalary,
            partTimeSalary,
            totalSalary,
            bonusProvision,
            socialInsurance,
            laborInsurance,
            totalPersonnelCost,

            // Operating expenses
            commissionFees,
            facilityExpenses,
            researchExpenses,
            generalExpenses,
            depreciation,
            totalOperatingExpense,

            // Profit
            operatingIncome,
            interestExpense,
            incomeBeforeTax,
            incomeTax,
            netIncome,

            // Cash flow
            loanProceeds,
            loanRepayment,
            investmentOutflow,
            ownerDrawing: fixed.ownerDrawing,
            cashInflow,
            cashOutflow: cashOutflow + investmentOutflow,
            netCashFlow,
            cashBalance,
        });
    }

    return data;
}

function aggregateToYearly(monthlyData) {
    const yearly = [];

    for (let year = 1; year <= 15; year++) {
        const yearData = monthlyData.filter(m => m.yearFromStart === year);

        if (yearData.length === 0) continue;

        const aggregated = {
            year,
            totalRevenue: yearData.reduce((sum, m) => sum + m.totalRevenue, 0),
            insuranceRevenue: yearData.reduce((sum, m) => sum + m.insuranceRevenue, 0),
            selfPayRevenue: yearData.reduce((sum, m) => sum + m.selfPayRevenue, 0),
            orthoRevenue: yearData.reduce((sum, m) => sum + m.orthoRevenue, 0),
            materialCost: yearData.reduce((sum, m) => sum + m.materialCost, 0),
            grossProfit: yearData.reduce((sum, m) => sum + m.grossProfit, 0),
            totalPersonnelCost: yearData.reduce((sum, m) => sum + m.totalPersonnelCost, 0),
            commissionFees: yearData.reduce((sum, m) => sum + m.commissionFees, 0),
            facilityExpenses: yearData.reduce((sum, m) => sum + m.facilityExpenses, 0),
            researchExpenses: yearData.reduce((sum, m) => sum + m.researchExpenses, 0),
            generalExpenses: yearData.reduce((sum, m) => sum + m.generalExpenses, 0),
            depreciation: yearData.reduce((sum, m) => sum + m.depreciation, 0),
            totalOperatingExpense: yearData.reduce((sum, m) => sum + m.totalOperatingExpense, 0),
            operatingIncome: yearData.reduce((sum, m) => sum + m.operatingIncome, 0),
            interestExpense: yearData.reduce((sum, m) => sum + m.interestExpense, 0),
            incomeBeforeTax: yearData.reduce((sum, m) => sum + m.incomeBeforeTax, 0),
            incomeTax: yearData.reduce((sum, m) => sum + m.incomeTax, 0),
            netIncome: yearData.reduce((sum, m) => sum + m.netIncome, 0),
            loanProceeds: yearData.reduce((sum, m) => sum + m.loanProceeds, 0),
            loanRepayment: yearData.reduce((sum, m) => sum + m.loanRepayment, 0),
            cashBalance: yearData[yearData.length - 1].cashBalance,
        };

        yearly.push(aggregated);
    }

    return yearly;
}

// ===================================
// Investment Table Functions
// ===================================

function renderInvestmentTable(category) {
    const tbody = document.getElementById(`${category}-body`);
    if (!tbody) return;

    tbody.innerHTML = '';

    state.investmentItems[category].forEach((item, index) => {
        const amount = calculateItemAmount(item);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="text" value="${item.description}" onchange="updateInvestmentItem('${category}', ${index}, 'description', this.value)"></td>
            <td><input type="checkbox" ${item.isFinancedByLoan ? 'checked' : ''} onchange="updateInvestmentItem('${category}', ${index}, 'isFinancedByLoan', this.checked)"></td>
            <td><input type="checkbox" ${item.isCapitalized ? 'checked' : ''} onchange="updateInvestmentItem('${category}', ${index}, 'isCapitalized', this.checked)"></td>
            <td><input type="number" value="${item.unitPrice}" onchange="updateInvestmentItem('${category}', ${index}, 'unitPrice', parseFloat(this.value))"></td>
            <td><input type="number" value="${item.quantity}" style="width: 60px;" onchange="updateInvestmentItem('${category}', ${index}, 'quantity', parseFloat(this.value))"></td>
            <td><input type="text" value="${item.unit}" style="width: 50px;" onchange="updateInvestmentItem('${category}', ${index}, 'unit', this.value)"></td>
            <td class="text-right">${formatCurrency(amount)}</td>
            <td><input type="number" value="${item.usefulLife}" style="width: 50px;" onchange="updateInvestmentItem('${category}', ${index}, 'usefulLife', parseInt(this.value))"></td>
            <td><button class="delete-btn" onclick="deleteInvestmentItem('${category}', ${index})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
            </button></td>
        `;
        tbody.appendChild(row);
    });

    updateCategoryTotal(category);
}

function calculateItemAmount(item) {
    const baseAmount = item.unitPrice * item.quantity;
    return item.isTaxIncluded ? baseAmount : Math.round(baseAmount * 1.1);
}

function updateInvestmentItem(category, index, field, value) {
    state.investmentItems[category][index][field] = value;
    renderInvestmentTable(category);
    updateInvestmentTotals();
    calculateAll();
}

function addInvestmentItem(category) {
    state.investmentItems[category].push({
        id: `new_${Date.now()}`,
        description: '新規項目',
        unitPrice: 0,
        quantity: 1,
        unit: '式',
        usefulLife: 5,
        isFinancedByLoan: true,
        isCapitalized: true,
        isTaxIncluded: false,
    });
    renderInvestmentTable(category);
    updateInvestmentTotals();
}

function deleteInvestmentItem(category, index) {
    state.investmentItems[category].splice(index, 1);
    renderInvestmentTable(category);
    updateInvestmentTotals();
    calculateAll();
}

function updateCategoryTotal(category) {
    const total = state.investmentItems[category].reduce((sum, item) => sum + calculateItemAmount(item), 0);
    const totalElement = document.getElementById(`${category}-total`);
    if (totalElement) {
        totalElement.textContent = formatCurrency(total);
    }
}

function updateInvestmentTotals() {
    const equipmentCategories = ['buildingEquipment', 'medicalEquipment', 'otherEquipment', 'software'];
    const equipmentTotal = equipmentCategories.reduce((sum, cat) => {
        return sum + state.investmentItems[cat].reduce((s, item) => s + calculateItemAmount(item), 0);
    }, 0);

    const depositsTotal = state.investmentItems.deposits.reduce((sum, item) => sum + calculateItemAmount(item), 0);
    const openingTotal = state.investmentItems.openingExpenses.reduce((sum, item) => sum + calculateItemAmount(item), 0);
    const workingCapital = parseInt(document.getElementById('workingCapitalAmount')?.value || 0) * 10000;

    const grandTotal = equipmentTotal + depositsTotal + openingTotal + workingCapital;

    // Calculate loan target (items marked as financed by loan)
    let loanTarget = 0;
    Object.values(state.investmentItems).forEach(items => {
        items.forEach(item => {
            if (item.isFinancedByLoan) {
                loanTarget += calculateItemAmount(item);
            }
        });
    });

    // Update display
    document.getElementById('total-equipment-investment').textContent = formatCurrency(equipmentTotal + depositsTotal);
    document.getElementById('total-opening-expenses').textContent = formatCurrency(openingTotal);
    document.getElementById('total-working-capital').textContent = formatCurrency(workingCapital);
    document.getElementById('grand-total-investment').textContent = formatCurrency(grandTotal);
    document.getElementById('total-loan-target').textContent = formatCurrency(loanTarget);
}

function calculateTotalInvestment() {
    let total = 0;
    Object.values(state.investmentItems).forEach(items => {
        items.forEach(item => {
            total += calculateItemAmount(item);
        });
    });
    total += parseInt(document.getElementById('workingCapitalAmount')?.value || 0) * 10000;
    return total;
}

// ===================================
// UI Update Functions
// ===================================

function updateRentCalculation() {
    const floorSpace = parseFloat(document.getElementById('floorSpace').value) || 30;
    const rentPerTsubo = parseInt(document.getElementById('rentPerTsubo').value) || 23000;
    const monthlyRent = floorSpace * rentPerTsubo;
    const monthlyRentWithTax = Math.round(monthlyRent * 1.1);

    document.getElementById('monthlyRent').textContent = formatCurrency(monthlyRent);
    document.getElementById('monthlyRentTax').textContent = formatCurrency(monthlyRentWithTax);

    // Update deposit items that are based on rent
    state.investmentItems.deposits.forEach(item => {
        if (item.id === 'tenant_deposit' || item.id === 'tenant_key_money') {
            item.unitPrice = monthlyRent;
        }
    });

    // Update advance rent in opening expenses
    state.investmentItems.openingExpenses.forEach(item => {
        if (item.id === 'advance_rent' || item.id === 'broker' || item.id === 'guarantor') {
            item.unitPrice = monthlyRentWithTax;
        }
    });

    // Update C工事 based on floor space
    state.investmentItems.buildingEquipment.forEach(item => {
        if (item.id === 'c_work') {
            item.quantity = floorSpace;
        }
    });

    renderInvestmentTable('deposits');
    renderInvestmentTable('openingExpenses');
    renderInvestmentTable('buildingEquipment');
}

function updateClinicType() {
    const type = document.getElementById('clinicType').value;

    document.getElementById('generalRevenueCard').classList.toggle('hidden', type !== 'general');
    document.getElementById('orthoRevenueCard').classList.toggle('hidden', type !== 'ortho');
    document.getElementById('generalCostRates').classList.toggle('hidden', type !== 'general');
    document.getElementById('orthoCostRates').classList.toggle('hidden', type !== 'ortho');

    calculateAll();
}

function updateOpeningType() {
    const type = document.getElementById('openingType').value;
    const isTenant = type === 'tenant';

    document.getElementById('rentPerTsuboGroup').classList.toggle('hidden', !isTenant);
    document.getElementById('calculatedRentDisplay').classList.toggle('hidden', !isTenant);
    document.getElementById('depositsCard').classList.toggle('hidden', !isTenant);
}

function toggleRelativeLoan() {
    const section = document.getElementById('relativeLoanSection');
    section.classList.toggle('hidden', !document.getElementById('hasRelativeLoan').checked);
}

function toggleDrEmployee() {
    const section = document.getElementById('drEmployeeSection');
    section.classList.toggle('hidden', !document.getElementById('hasDrEmployee').checked);
}

function updateDashboardSummary() {
    const { monthlyData, yearlyData } = state.results;

    if (!monthlyData || monthlyData.length === 0) return;

    // Investment totals
    const totalInvestment = calculateTotalInvestment();
    const equipmentCategories = ['buildingEquipment', 'medicalEquipment', 'otherEquipment', 'software', 'deposits'];
    const equipmentTotal = equipmentCategories.reduce((sum, cat) => {
        return sum + (state.investmentItems[cat]?.reduce((s, item) => s + calculateItemAmount(item), 0) || 0);
    }, 0);
    const openingTotal = state.investmentItems.openingExpenses?.reduce((sum, item) => sum + calculateItemAmount(item), 0) || 0;
    const workingCapital = parseInt(document.getElementById('workingCapitalAmount')?.value || 0) * 10000;

    document.getElementById('summary-total-investment').textContent = formatCurrency(totalInvestment);
    document.getElementById('summary-equipment').textContent = formatCurrency(equipmentTotal);
    document.getElementById('summary-opening').textContent = formatCurrency(openingTotal);
    document.getElementById('summary-working-capital').textContent = formatCurrency(workingCapital);

    // Funding totals
    const premise = collectPremiseConditions();
    const equipmentLoan = premise.loanConditions.equipmentLoan.amount;
    const workingLoan = premise.loanConditions.workingCapitalLoan.amount;
    const relativeLoan = premise.loanConditions.relativeLoan?.amount || 0;
    const totalLoan = equipmentLoan + workingLoan + relativeLoan;
    const equity = premise.equityCapital;

    document.getElementById('summary-total-funding').textContent = formatCurrency(totalLoan + equity);
    document.getElementById('summary-equipment-loan').textContent = formatCurrency(equipmentLoan);
    document.getElementById('summary-working-loan').textContent = formatCurrency(workingLoan);
    document.getElementById('summary-equity').textContent = formatCurrency(equity);

    // Year 1 projections
    const year1 = yearlyData[0];
    if (year1) {
        document.getElementById('summary-year1-revenue').textContent = formatCurrency(year1.totalRevenue);
        document.getElementById('summary-year1-profit').textContent = formatCurrency(year1.operatingIncome);
        const margin = year1.totalRevenue > 0 ? (year1.operatingIncome / year1.totalRevenue * 100).toFixed(1) : 0;
        document.getElementById('summary-year1-margin').textContent = `${margin}%`;
    }

    // Cash flow status
    let minCash = Infinity;
    let minCashMonth = 0;
    monthlyData.forEach(m => {
        if (m.cashBalance < minCash) {
            minCash = m.cashBalance;
            minCashMonth = m.month;
        }
    });

    document.getElementById('summary-min-cash').textContent = formatCurrency(minCash);
    document.getElementById('summary-min-cash-month').textContent = `${minCashMonth}ヶ月目`;

    const badge = document.getElementById('cash-status-badge');
    const warning = document.getElementById('cash-warning');
    const warningText = document.getElementById('cash-warning-text');

    if (minCash < 0) {
        badge.textContent = '要注意';
        badge.className = 'badge badge-danger';
        warning.classList.remove('hidden');
        warningText.textContent = `${minCashMonth}ヶ月目に資金がマイナスになります。借入額または経費の見直しが必要です。`;
    } else if (minCash < 1000000) {
        badge.textContent = '注意';
        badge.className = 'badge badge-warning';
        warning.classList.remove('hidden');
        warningText.textContent = `資金残高が100万円を下回る月があります。運転資金の確保を検討してください。`;
    } else {
        badge.textContent = '良好';
        badge.className = 'badge badge-success';
        warning.classList.add('hidden');
    }
}

// ===================================
// Results Display Functions
// ===================================

function switchResultsView(view) {
    state.resultsView = view;
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
    });
    document.getElementById('displayYear').disabled = view === 'yearly';
    updateResultsDisplay();
}

function updateResultsDisplay() {
    renderIncomeStatementTable();
    renderLoanScheduleTable();
    renderDepreciationTable();
    renderCashFlowTable();
}

function renderIncomeStatementTable() {
    const { monthlyData, yearlyData } = state.results;
    const headerEl = document.getElementById('income-statement-header');
    const bodyEl = document.getElementById('income-statement-body');

    if (!monthlyData || monthlyData.length === 0) return;

    let data, headers;

    if (state.resultsView === 'monthly') {
        const year = parseInt(document.getElementById('displayYear').value);
        data = monthlyData.filter(m => m.yearFromStart === year);
        headers = data.map(m => `${m.calendarMonth}月`);
        headers.push('年計');
    } else {
        data = yearlyData.slice(0, 5);
        headers = data.map(y => `${y.year}年目`);
    }

    // Render header
    headerEl.innerHTML = `<tr><th>項目</th>${headers.map(h => `<th>${h}</th>`).join('')}</tr>`;

    // Define rows
    const rows = [
        { label: '【医業収益】', isSection: true },
        { label: '保険診療収入', key: 'insuranceRevenue' },
        { label: '自費診療収入', key: 'selfPayRevenue' },
        { label: '医業収益合計', key: 'totalRevenue', isSubtotal: true },
        { label: '【売上原価】', isSection: true },
        { label: '診療材料費・技工料', key: 'materialCost' },
        { label: '売上総利益', key: 'grossProfit', isSubtotal: true },
        { label: '【医業費用】', isSection: true },
        { label: '給与費', key: 'totalPersonnelCost' },
        { label: '委託費', key: 'commissionFees' },
        { label: '設備関係費', key: 'facilityExpenses' },
        { label: '研究研修費', key: 'researchExpenses' },
        { label: '経費', key: 'generalExpenses' },
        { label: '減価償却費', key: 'depreciation' },
        { label: '医業費用合計', key: 'totalOperatingExpense', isSubtotal: true },
        { label: '経常利益', key: 'operatingIncome', isTotal: true },
        { label: '支払利息', key: 'interestExpense' },
        { label: '税引前純利益', key: 'incomeBeforeTax', isSubtotal: true },
        { label: '所得税等', key: 'incomeTax' },
        { label: '当期純利益', key: 'netIncome', isTotal: true },
    ];

    let bodyHtml = '';
    rows.forEach(row => {
        let rowClass = '';
        if (row.isSection) rowClass = 'section-header';
        else if (row.isSubtotal) rowClass = 'subtotal-row';
        else if (row.isTotal) rowClass = 'total-row';

        bodyHtml += `<tr class="${rowClass}"><td>${row.label}</td>`;

        if (!row.isSection) {
            data.forEach(d => {
                const value = d[row.key] || 0;
                const valueClass = value < 0 ? 'negative' : (value > 0 && row.isTotal ? 'positive' : '');
                bodyHtml += `<td class="${valueClass}">${formatCurrency(value)}</td>`;
            });

            // Year total for monthly view
            if (state.resultsView === 'monthly') {
                const yearTotal = data.reduce((sum, d) => sum + (d[row.key] || 0), 0);
                const totalClass = yearTotal < 0 ? 'negative' : (yearTotal > 0 && row.isTotal ? 'positive' : '');
                bodyHtml += `<td class="${totalClass}">${formatCurrency(yearTotal)}</td>`;
            }
        } else {
            const colspan = state.resultsView === 'monthly' ? data.length + 1 : data.length;
            bodyHtml += `<td colspan="${colspan}"></td>`;
        }

        bodyHtml += '</tr>';
    });

    // Cash balance row
    bodyHtml += `<tr class="total-row"><td>月末キャッシュ残高</td>`;
    data.forEach(d => {
        const value = d.cashBalance || 0;
        const valueClass = value < 0 ? 'negative' : '';
        bodyHtml += `<td class="${valueClass}">${formatCurrency(value)}</td>`;
    });
    if (state.resultsView === 'monthly') {
        const lastCash = data[data.length - 1]?.cashBalance || 0;
        bodyHtml += `<td>${formatCurrency(lastCash)}</td>`;
    }
    bodyHtml += '</tr>';

    bodyEl.innerHTML = bodyHtml;
}

function renderLoanScheduleTable() {
    const { loanSchedule } = state.results;
    const headerEl = document.getElementById('loan-schedule-header');
    const bodyEl = document.getElementById('loan-schedule-body');

    if (!loanSchedule || loanSchedule.length === 0) return;

    // Group by month and aggregate
    const monthlyLoan = {};
    loanSchedule.forEach(l => {
        if (!monthlyLoan[l.month]) {
            monthlyLoan[l.month] = { month: l.month, borrowing: 0, principalPayment: 0, interestPayment: 0, closingBalance: 0 };
        }
        monthlyLoan[l.month].borrowing += l.borrowing;
        monthlyLoan[l.month].principalPayment += l.principalPayment;
        monthlyLoan[l.month].interestPayment += l.interestPayment;
        monthlyLoan[l.month].closingBalance += l.closingBalance;
    });

    let data;
    if (state.resultsView === 'monthly') {
        const year = parseInt(document.getElementById('displayYear').value);
        const startMonth = (year - 1) * 12 + 1;
        const endMonth = year * 12;
        data = Object.values(monthlyLoan).filter(l => l.month >= startMonth && l.month <= endMonth);
    } else {
        // Aggregate to yearly
        data = [];
        for (let year = 1; year <= 5; year++) {
            const yearData = Object.values(monthlyLoan).filter(l => Math.ceil(l.month / 12) === year);
            if (yearData.length > 0) {
                data.push({
                    year,
                    borrowing: yearData.reduce((s, l) => s + l.borrowing, 0),
                    principalPayment: yearData.reduce((s, l) => s + l.principalPayment, 0),
                    interestPayment: yearData.reduce((s, l) => s + l.interestPayment, 0),
                    closingBalance: yearData[yearData.length - 1].closingBalance,
                });
            }
        }
    }

    const headers = state.resultsView === 'monthly'
        ? data.map((_, i) => `${i + 1}月`)
        : data.map(d => `${d.year}年目`);

    headerEl.innerHTML = `<tr><th>項目</th>${headers.map(h => `<th>${h}</th>`).join('')}</tr>`;

    const rows = [
        { label: '借入実行', key: 'borrowing' },
        { label: '元本返済', key: 'principalPayment' },
        { label: '利息支払', key: 'interestPayment' },
        { label: '借入残高', key: 'closingBalance', isTotal: true },
    ];

    let bodyHtml = '';
    rows.forEach(row => {
        const rowClass = row.isTotal ? 'total-row' : '';
        bodyHtml += `<tr class="${rowClass}"><td>${row.label}</td>`;
        data.forEach(d => {
            bodyHtml += `<td>${formatCurrency(d[row.key])}</td>`;
        });
        bodyHtml += '</tr>';
    });

    bodyEl.innerHTML = bodyHtml;
}

function renderDepreciationTable() {
    const { depreciationSchedule, monthlyData } = state.results;
    const headerEl = document.getElementById('depreciation-header');
    const bodyEl = document.getElementById('depreciation-body');

    if (!depreciationSchedule || depreciationSchedule.length === 0) return;

    let headers, data;

    if (state.resultsView === 'monthly') {
        const year = parseInt(document.getElementById('displayYear').value);
        headers = Array.from({ length: 12 }, (_, i) => `${i + 1}月`);
        headers.push('年計');

        data = depreciationSchedule.map(item => {
            const monthlyValues = [];
            const startMonth = (year - 1) * 12 + 1;
            for (let m = startMonth; m < startMonth + 12; m++) {
                if (m >= item.startMonth && m < item.startMonth + item.totalMonths) {
                    monthlyValues.push(item.monthlyDepreciation);
                } else {
                    monthlyValues.push(0);
                }
            }
            return {
                description: item.description,
                acquisitionCost: item.acquisitionCost,
                usefulLife: item.usefulLife,
                monthlyValues,
                yearTotal: monthlyValues.reduce((s, v) => s + v, 0),
            };
        });
    } else {
        headers = ['1年目', '2年目', '3年目', '4年目', '5年目'];

        data = depreciationSchedule.map(item => {
            const yearlyValues = [];
            for (let year = 1; year <= 5; year++) {
                let yearTotal = 0;
                const startMonth = (year - 1) * 12 + 1;
                for (let m = startMonth; m < startMonth + 12; m++) {
                    if (m >= item.startMonth && m < item.startMonth + item.totalMonths) {
                        yearTotal += item.monthlyDepreciation;
                    }
                }
                yearlyValues.push(yearTotal);
            }
            return {
                description: item.description,
                acquisitionCost: item.acquisitionCost,
                usefulLife: item.usefulLife,
                yearlyValues,
            };
        });
    }

    headerEl.innerHTML = `<tr><th>資産名</th><th>取得価額</th><th>耐用年数</th>${headers.map(h => `<th>${h}</th>`).join('')}</tr>`;

    let bodyHtml = '';
    data.forEach(item => {
        bodyHtml += `<tr>
            <td>${item.description}</td>
            <td>${formatCurrency(item.acquisitionCost)}</td>
            <td>${item.usefulLife}年</td>`;

        if (state.resultsView === 'monthly') {
            item.monthlyValues.forEach(v => {
                bodyHtml += `<td>${formatCurrency(v)}</td>`;
            });
            bodyHtml += `<td>${formatCurrency(item.yearTotal)}</td>`;
        } else {
            item.yearlyValues.forEach(v => {
                bodyHtml += `<td>${formatCurrency(v)}</td>`;
            });
        }
        bodyHtml += '</tr>';
    });

    // Total row
    bodyHtml += '<tr class="total-row"><td>合計</td><td></td><td></td>';
    if (state.resultsView === 'monthly') {
        for (let i = 0; i < 12; i++) {
            const total = data.reduce((s, d) => s + d.monthlyValues[i], 0);
            bodyHtml += `<td>${formatCurrency(total)}</td>`;
        }
        const grandTotal = data.reduce((s, d) => s + d.yearTotal, 0);
        bodyHtml += `<td>${formatCurrency(grandTotal)}</td>`;
    } else {
        for (let i = 0; i < 5; i++) {
            const total = data.reduce((s, d) => s + d.yearlyValues[i], 0);
            bodyHtml += `<td>${formatCurrency(total)}</td>`;
        }
    }
    bodyHtml += '</tr>';

    bodyEl.innerHTML = bodyHtml;
}

function renderCashFlowTable() {
    const { monthlyData, yearlyData } = state.results;
    const headerEl = document.getElementById('cashflow-header');
    const bodyEl = document.getElementById('cashflow-body');

    if (!monthlyData || monthlyData.length === 0) return;

    let data, headers;

    if (state.resultsView === 'monthly') {
        const year = parseInt(document.getElementById('displayYear').value);
        data = monthlyData.filter(m => m.yearFromStart === year);
        headers = data.map(m => `${m.calendarMonth}月`);
    } else {
        data = yearlyData.slice(0, 5);
        headers = data.map(y => `${y.year}年目`);
    }

    headerEl.innerHTML = `<tr><th>項目</th>${headers.map(h => `<th>${h}</th>`).join('')}</tr>`;

    const rows = [
        { label: '【営業キャッシュフロー】', isSection: true },
        { label: '当期純利益', key: 'netIncome' },
        { label: '減価償却費', key: 'depreciation' },
        { label: '【投資キャッシュフロー】', isSection: true },
        { label: '設備投資', key: 'investmentOutflow', negate: true },
        { label: '【財務キャッシュフロー】', isSection: true },
        { label: '借入実行', key: 'loanProceeds' },
        { label: '借入返済', key: 'loanRepayment', negate: true },
        { label: '事業主貸', key: 'ownerDrawing', negate: true },
        { label: '当月キャッシュフロー', key: 'netCashFlow', isTotal: true },
        { label: '月末キャッシュ残高', key: 'cashBalance', isTotal: true },
    ];

    let bodyHtml = '';
    rows.forEach(row => {
        let rowClass = '';
        if (row.isSection) rowClass = 'section-header';
        else if (row.isTotal) rowClass = 'total-row';

        bodyHtml += `<tr class="${rowClass}"><td>${row.label}</td>`;

        if (!row.isSection) {
            data.forEach(d => {
                let value = d[row.key] || 0;
                if (row.negate) value = -value;
                const valueClass = value < 0 ? 'negative' : '';
                bodyHtml += `<td class="${valueClass}">${formatCurrency(value)}</td>`;
            });
        } else {
            bodyHtml += `<td colspan="${data.length}"></td>`;
        }

        bodyHtml += '</tr>';
    });

    bodyEl.innerHTML = bodyHtml;
}

// ===================================
// Chart Functions
// ===================================

function renderDashboardCharts() {
    const { monthlyData } = state.results;
    if (!monthlyData || monthlyData.length === 0) return;

    const first60Months = monthlyData.slice(0, 60);

    // Cash balance chart
    renderChart('dashboard-cash-chart', {
        type: 'line',
        data: {
            labels: first60Months.map(m => `${m.month}月`),
            datasets: [{
                label: 'キャッシュ残高',
                data: first60Months.map(m => m.cashBalance),
                borderColor: '#14919b',
                backgroundColor: 'rgba(20, 145, 155, 0.1)',
                fill: true,
                tension: 0.4,
            }]
        },
        options: getChartOptions('キャッシュ残高推移')
    });

    // Revenue/Profit chart
    renderChart('dashboard-revenue-chart', {
        type: 'bar',
        data: {
            labels: first60Months.map(m => `${m.month}月`),
            datasets: [
                {
                    label: '売上',
                    data: first60Months.map(m => m.totalRevenue),
                    backgroundColor: 'rgba(26, 58, 92, 0.7)',
                },
                {
                    label: '経常利益',
                    data: first60Months.map(m => m.operatingIncome),
                    backgroundColor: 'rgba(20, 145, 155, 0.7)',
                }
            ]
        },
        options: getChartOptions('売上・利益推移')
    });
}

function renderAllCharts() {
    const { monthlyData, yearlyData, loanSchedule } = state.results;
    if (!monthlyData || monthlyData.length === 0) return;

    // Revenue chart (15 years yearly)
    renderChart('revenue-chart', {
        type: 'bar',
        data: {
            labels: yearlyData.map(y => `${y.year}年目`),
            datasets: [
                {
                    label: '保険診療',
                    data: yearlyData.map(y => y.insuranceRevenue),
                    backgroundColor: 'rgba(26, 58, 92, 0.8)',
                },
                {
                    label: '自費診療',
                    data: yearlyData.map(y => y.selfPayRevenue),
                    backgroundColor: 'rgba(20, 145, 155, 0.8)',
                }
            ]
        },
        options: {
            ...getChartOptions('売上推移'),
            scales: {
                x: { stacked: true },
                y: { stacked: true, ticks: { callback: v => formatCurrencyShort(v) } }
            }
        }
    });

    // Profit chart
    renderChart('profit-chart', {
        type: 'line',
        data: {
            labels: yearlyData.map(y => `${y.year}年目`),
            datasets: [
                {
                    label: '売上総利益',
                    data: yearlyData.map(y => y.grossProfit),
                    borderColor: '#1a3a5c',
                    backgroundColor: 'rgba(26, 58, 92, 0.1)',
                },
                {
                    label: '経常利益',
                    data: yearlyData.map(y => y.operatingIncome),
                    borderColor: '#14919b',
                    backgroundColor: 'rgba(20, 145, 155, 0.1)',
                },
                {
                    label: '純利益',
                    data: yearlyData.map(y => y.netIncome),
                    borderColor: '#059669',
                    backgroundColor: 'rgba(5, 150, 105, 0.1)',
                }
            ]
        },
        options: getChartOptions('利益推移')
    });

    // Cash chart
    renderChart('cash-chart', {
        type: 'line',
        data: {
            labels: yearlyData.map(y => `${y.year}年目`),
            datasets: [{
                label: 'キャッシュ残高',
                data: yearlyData.map(y => y.cashBalance),
                borderColor: '#14919b',
                backgroundColor: 'rgba(20, 145, 155, 0.2)',
                fill: true,
            }]
        },
        options: getChartOptions('キャッシュ残高推移')
    });

    // Loan chart
    const yearlyLoanBalance = [];
    for (let year = 1; year <= 15; year++) {
        const monthEnd = year * 12;
        const balance = loanSchedule
            .filter(l => l.month === monthEnd)
            .reduce((sum, l) => sum + l.closingBalance, 0);
        yearlyLoanBalance.push(balance);
    }

    renderChart('loan-chart', {
        type: 'bar',
        data: {
            labels: yearlyData.map(y => `${y.year}年目`),
            datasets: [{
                label: '借入残高',
                data: yearlyLoanBalance,
                backgroundColor: 'rgba(220, 38, 38, 0.7)',
            }]
        },
        options: getChartOptions('借入残高推移')
    });

    // Expense breakdown (first year)
    const year1 = yearlyData[0];
    if (year1) {
        renderChart('expense-chart', {
            type: 'doughnut',
            data: {
                labels: ['人件費', '委託費', '設備関係費', '研究研修費', '経費', '減価償却費'],
                datasets: [{
                    data: [
                        year1.totalPersonnelCost,
                        year1.commissionFees,
                        year1.facilityExpenses,
                        year1.researchExpenses,
                        year1.generalExpenses,
                        year1.depreciation
                    ],
                    backgroundColor: [
                        '#1a3a5c', '#14919b', '#059669', '#d97706', '#dc2626', '#6b7280'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'right' }
                }
            }
        });
    }

    // Investment breakdown
    const investmentData = [];
    const investmentLabels = [];

    const categories = [
        { key: 'buildingEquipment', label: '建物附属設備' },
        { key: 'medicalEquipment', label: '医療用機械備品' },
        { key: 'otherEquipment', label: 'その他備品' },
        { key: 'software', label: 'ソフトウェア' },
        { key: 'deposits', label: '保証金' },
        { key: 'openingExpenses', label: '開業費用' },
    ];

    categories.forEach(cat => {
        const total = state.investmentItems[cat.key]?.reduce((s, item) => s + calculateItemAmount(item), 0) || 0;
        if (total > 0) {
            investmentLabels.push(cat.label);
            investmentData.push(total);
        }
    });

    const workingCap = parseInt(document.getElementById('workingCapitalAmount')?.value || 0) * 10000;
    if (workingCap > 0) {
        investmentLabels.push('運転資金');
        investmentData.push(workingCap);
    }

    renderChart('investment-chart', {
        type: 'pie',
        data: {
            labels: investmentLabels,
            datasets: [{
                data: investmentData,
                backgroundColor: [
                    '#1a3a5c', '#245a82', '#14919b', '#2cb1bc', '#059669', '#10b981', '#d97706'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'right' }
            }
        }
    });
}

function renderChart(canvasId, config) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    // Destroy existing chart
    if (state.charts[canvasId]) {
        state.charts[canvasId].destroy();
    }

    state.charts[canvasId] = new Chart(canvas, config);
}

function getChartOptions(title) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: false,
                text: title
            }
        },
        scales: {
            y: {
                ticks: {
                    callback: function(value) {
                        return formatCurrencyShort(value);
                    }
                }
            }
        }
    };
}

// ===================================
// Export Functions
// ===================================

function exportToExcel() {
    const { monthlyData, yearlyData, loanSchedule, depreciationSchedule } = state.results;

    if (!monthlyData || monthlyData.length === 0) {
        alert('計算結果がありません。先に計算を実行してください。');
        return;
    }

    const wb = XLSX.utils.book_new();

    // 前提条件シート
    const premiseData = [
        ['歯科開業事業計画書', '', '', new Date().toLocaleDateString('ja-JP')],
        [],
        ['【前提条件】'],
        ['診療科目', document.getElementById('clinicType').value === 'general' ? '一般歯科' : '矯正歯科'],
        ['事業開始年月', `${document.getElementById('businessStartYear').value}年${document.getElementById('businessStartMonth').value}月`],
        [],
        ['【借入条件】'],
        ['設備資金借入額', parseInt(document.getElementById('equipmentLoanAmount').value) * 10000],
        ['設備資金金利', `${document.getElementById('equipmentLoanRate').value}%`],
        ['運転資金借入額', parseInt(document.getElementById('workingLoanAmount').value) * 10000],
        ['運転資金金利', `${document.getElementById('workingLoanRate').value}%`],
        ['自己資金', parseInt(document.getElementById('equityCapital').value) * 10000],
    ];
    const premiseSheet = XLSX.utils.aoa_to_sheet(premiseData);
    XLSX.utils.book_append_sheet(wb, premiseSheet, '前提条件');

    // 投資予算シート
    const investmentData = [['【投資予算】'], ['項目', '内容', '融資対象', '資産計上', '金額', '耐用年数']];
    Object.entries(state.investmentItems).forEach(([category, items]) => {
        items.forEach(item => {
            investmentData.push([
                category,
                item.description,
                item.isFinancedByLoan ? '○' : '',
                item.isCapitalized ? '○' : '',
                calculateItemAmount(item),
                item.usefulLife > 0 ? `${item.usefulLife}年` : '-'
            ]);
        });
    });
    investmentData.push([]);
    investmentData.push(['投資総額', '', '', '', calculateTotalInvestment()]);
    const investmentSheet = XLSX.utils.aoa_to_sheet(investmentData);
    XLSX.utils.book_append_sheet(wb, investmentSheet, '投資予算');

    // 収支計画シート（月次）
    const incomeHeaders = ['項目'];
    for (let i = 1; i <= 60; i++) incomeHeaders.push(`${i}月`);

    const incomeRows = [
        ['売上高', ...monthlyData.slice(0, 60).map(m => m.totalRevenue)],
        ['売上原価', ...monthlyData.slice(0, 60).map(m => m.materialCost)],
        ['売上総利益', ...monthlyData.slice(0, 60).map(m => m.grossProfit)],
        ['人件費', ...monthlyData.slice(0, 60).map(m => m.totalPersonnelCost)],
        ['委託費', ...monthlyData.slice(0, 60).map(m => m.commissionFees)],
        ['設備関係費', ...monthlyData.slice(0, 60).map(m => m.facilityExpenses)],
        ['減価償却費', ...monthlyData.slice(0, 60).map(m => m.depreciation)],
        ['経常利益', ...monthlyData.slice(0, 60).map(m => m.operatingIncome)],
        ['支払利息', ...monthlyData.slice(0, 60).map(m => m.interestExpense)],
        ['純利益', ...monthlyData.slice(0, 60).map(m => m.netIncome)],
        ['キャッシュ残高', ...monthlyData.slice(0, 60).map(m => m.cashBalance)],
    ];

    const incomeData = [incomeHeaders, ...incomeRows];
    const incomeSheet = XLSX.utils.aoa_to_sheet(incomeData);
    XLSX.utils.book_append_sheet(wb, incomeSheet, '収支計画（月次）');

    // 収支計画シート（年次）
    const yearlyHeaders = ['項目', ...yearlyData.map(y => `${y.year}年目`)];
    const yearlyRows = [
        ['売上高', ...yearlyData.map(y => y.totalRevenue)],
        ['売上総利益', ...yearlyData.map(y => y.grossProfit)],
        ['経常利益', ...yearlyData.map(y => y.operatingIncome)],
        ['純利益', ...yearlyData.map(y => y.netIncome)],
        ['キャッシュ残高', ...yearlyData.map(y => y.cashBalance)],
    ];
    const yearlySheet = XLSX.utils.aoa_to_sheet([yearlyHeaders, ...yearlyRows]);
    XLSX.utils.book_append_sheet(wb, yearlySheet, '収支計画（年次）');

    // 借入計画シート
    const loanHeaders = ['月', '借入実行', '元本返済', '利息支払', '残高'];
    const monthlyLoanAgg = {};
    loanSchedule.forEach(l => {
        if (!monthlyLoanAgg[l.month]) {
            monthlyLoanAgg[l.month] = { borrowing: 0, principal: 0, interest: 0, balance: 0 };
        }
        monthlyLoanAgg[l.month].borrowing += l.borrowing;
        monthlyLoanAgg[l.month].principal += l.principalPayment;
        monthlyLoanAgg[l.month].interest += l.interestPayment;
        monthlyLoanAgg[l.month].balance += l.closingBalance;
    });

    const loanRows = Object.entries(monthlyLoanAgg)
        .slice(0, 180)
        .map(([month, data]) => [month, data.borrowing, data.principal, data.interest, data.balance]);
    const loanSheet = XLSX.utils.aoa_to_sheet([loanHeaders, ...loanRows]);
    XLSX.utils.book_append_sheet(wb, loanSheet, '借入計画');

    // 減価償却費シート
    const depHeaders = ['資産名', '取得価額', '耐用年数', '月額償却費'];
    const depRows = depreciationSchedule.map(item => [
        item.description,
        item.acquisitionCost,
        item.usefulLife,
        item.monthlyDepreciation
    ]);
    const depSheet = XLSX.utils.aoa_to_sheet([depHeaders, ...depRows]);
    XLSX.utils.book_append_sheet(wb, depSheet, '減価償却費');

    // Download
    const fileName = `歯科開業事業計画書_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, fileName);
}

// ===================================
// Save/Load Functions
// ===================================

function saveProject() {
    const projectData = {
        version: '1.0',
        savedAt: new Date().toISOString(),
        investmentItems: state.investmentItems,
        formData: collectAllFormData(),
    };

    const json = JSON.stringify(projectData, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `歯科開業計画_${new Date().toISOString().split('T')[0]}.json`;
    a.click();

    URL.revokeObjectURL(url);
}

function loadProject() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';

    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                applyProjectData(data);
                calculateAll();
                alert('プロジェクトを読み込みました。');
            } catch (err) {
                alert('ファイルの読み込みに失敗しました。');
                console.error(err);
            }
        };
        reader.readAsText(file);
    };

    input.click();
}

function collectAllFormData() {
    const formData = {};
    document.querySelectorAll('input, select').forEach(el => {
        if (el.id) {
            if (el.type === 'checkbox') {
                formData[el.id] = el.checked;
            } else {
                formData[el.id] = el.value;
            }
        }
    });
    return formData;
}

function applyProjectData(data) {
    // Restore form data
    if (data.formData) {
        Object.entries(data.formData).forEach(([id, value]) => {
            const el = document.getElementById(id);
            if (el) {
                if (el.type === 'checkbox') {
                    el.checked = value;
                } else {
                    el.value = value;
                }
            }
        });
    }

    // Restore investment items
    if (data.investmentItems) {
        state.investmentItems = data.investmentItems;
        Object.keys(state.investmentItems).forEach(category => {
            renderInvestmentTable(category);
        });
    }

    updateRentCalculation();
    updateInvestmentTotals();
}

// ===================================
// Utility Functions
// ===================================

function formatCurrency(value) {
    if (value === undefined || value === null || isNaN(value)) return '¥0';
    return '¥' + Math.round(value).toLocaleString('ja-JP');
}

function formatCurrencyShort(value) {
    if (Math.abs(value) >= 100000000) {
        return '¥' + (value / 100000000).toFixed(1) + '億';
    } else if (Math.abs(value) >= 10000) {
        return '¥' + (value / 10000).toFixed(0) + '万';
    }
    return '¥' + value.toLocaleString('ja-JP');
}
