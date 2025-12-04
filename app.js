// ===== US STATES DATA =====
const US_STATES = [
    { code: 'AL', name: 'Alabama' },
    { code: 'AK', name: 'Alaska' },
    { code: 'AZ', name: 'Arizona' },
    { code: 'AR', name: 'Arkansas' },
    { code: 'CA', name: 'California' },
    { code: 'CO', name: 'Colorado' },
    { code: 'CT', name: 'Connecticut' },
    { code: 'DE', name: 'Delaware' },
    { code: 'FL', name: 'Florida' },
    { code: 'GA', name: 'Georgia' },
    { code: 'HI', name: 'Hawaii' },
    { code: 'ID', name: 'Idaho' },
    { code: 'IL', name: 'Illinois' },
    { code: 'IN', name: 'Indiana' },
    { code: 'IA', name: 'Iowa' },
    { code: 'KS', name: 'Kansas' },
    { code: 'KY', name: 'Kentucky' },
    { code: 'LA', name: 'Louisiana' },
    { code: 'ME', name: 'Maine' },
    { code: 'MD', name: 'Maryland' },
    { code: 'MA', name: 'Massachusetts' },
    { code: 'MI', name: 'Michigan' },
    { code: 'MN', name: 'Minnesota' },
    { code: 'MS', name: 'Mississippi' },
    { code: 'MO', name: 'Missouri' },
    { code: 'MT', name: 'Montana' },
    { code: 'NE', name: 'Nebraska' },
    { code: 'NV', name: 'Nevada' },
    { code: 'NH', name: 'New Hampshire' },
    { code: 'NJ', name: 'New Jersey' },
    { code: 'NM', name: 'New Mexico' },
    { code: 'NY', name: 'New York' },
    { code: 'NC', name: 'North Carolina' },
    { code: 'ND', name: 'North Dakota' },
    { code: 'OH', name: 'Ohio' },
    { code: 'OK', name: 'Oklahoma' },
    { code: 'OR', name: 'Oregon' },
    { code: 'PA', name: 'Pennsylvania' },
    { code: 'RI', name: 'Rhode Island' },
    { code: 'SC', name: 'South Carolina' },
    { code: 'SD', name: 'South Dakota' },
    { code: 'TN', name: 'Tennessee' },
    { code: 'TX', name: 'Texas' },
    { code: 'UT', name: 'Utah' },
    { code: 'VT', name: 'Vermont' },
    { code: 'VA', name: 'Virginia' },
    { code: 'WA', name: 'Washington' },
    { code: 'WV', name: 'West Virginia' },
    { code: 'WI', name: 'Wisconsin' },
    { code: 'WY', name: 'Wyoming' },
    { code: 'DC', name: 'District of Columbia' }
];

// ===== DEFAULT PAYER PORTALS DATA =====
const DEFAULT_PORTALS = [
    // Federal Payers
    { name: 'Medicare', url: 'https://www.cms.gov/medicare', state: 'Federal', description: 'Official Medicare information and resources' },
    { name: 'Medicare Provider Portal', url: 'https://portal.cms.gov/', state: 'Federal', description: 'CMS Enterprise Portal for providers' },
    { name: 'Medicaid.gov', url: 'https://www.medicaid.gov/medicaid/index.html', state: 'Federal', description: 'Federal Medicaid program information' },
    { name: 'TRICARE', url: 'https://www.tricare.mil/Plans/HealthPlans', state: 'Federal', description: 'Military health system for service members and families' },
    { name: 'TRICARE For Providers', url: 'https://www.tricare.mil/Plans/HealthPlans/TFP', state: 'Federal', description: 'TRICARE provider portal and resources' },
    { name: 'Veterans Affairs (VA)', url: 'https://www.va.gov/health/', state: 'Federal', description: 'Veterans health administration portal' },
    { name: 'VA Provider Portal', url: 'https://www.va.gov/HEALTHBENEFITS/access/', state: 'Federal', description: 'VA healthcare provider access' },
    { name: 'Indian Health Service (IHS)', url: 'https://www.ihs.gov/', state: 'Federal', description: 'Federal health program for American Indians and Alaska Natives' },
    { name: 'Federal Employees Health Benefits (FEHB)', url: 'https://www.opm.gov/healthcare-insurance/healthcare/', state: 'Federal', description: 'Health insurance for federal employees' },
    { name: 'CMS.gov', url: 'https://www.cms.gov/', state: 'Federal', description: 'Centers for Medicare & Medicaid Services' },
    { name: 'CHAMPVA', url: 'https://www.va.gov/health-care/family-caregiver-benefits/champva/', state: 'Federal', description: 'Civilian Health and Medical Program of the VA' },
    { name: 'Medicare Administrative Contractors', url: 'https://www.cms.gov/medicare/coordination-benefits-recovery/overview/medicare-administrative-contractors-macs', state: 'Federal', description: 'MAC provider resources and contacts' },

    // National Payers
    { name: 'UnitedHealthcare', url: 'https://www.uhcprovider.com/', state: 'National', description: 'Provider portal for claims, eligibility, and authorizations' },
    { name: 'Anthem Blue Cross Blue Shield', url: 'https://www.anthem.com/provider/', state: 'National', description: 'National BCBS provider portal' },
    { name: 'Aetna', url: 'https://www.aetna.com/health-care-professionals.html', state: 'National', description: 'Provider resources and portal access' },
    { name: 'Cigna', url: 'https://cignaforhcp.cigna.com/', state: 'National', description: 'Healthcare professional portal' },
    { name: 'Humana', url: 'https://www.humana.com/provider', state: 'National', description: 'Provider portal for claims and authorizations' },

    // California
    { name: 'Blue Shield of California', url: 'https://www.blueshieldca.com/provider', state: 'CA', description: 'California provider portal' },
    { name: 'Health Net', url: 'https://www.healthnet.com/portal/provider', state: 'CA', description: 'California health plan provider portal' },
    { name: 'Kaiser Permanente', url: 'https://healthy.kaiserpermanente.org/health-wellness', state: 'CA', description: 'Kaiser provider resources' },
    { name: 'LA Care', url: 'https://www.lacare.org/providers', state: 'CA', description: 'Los Angeles County health plan' },

    // Texas
    { name: 'Blue Cross Blue Shield of Texas', url: 'https://www.bcbstx.com/provider', state: 'TX', description: 'Texas BCBS provider portal' },
    { name: 'Superior HealthPlan', url: 'https://www.superiorhealthplan.com/providers.html', state: 'TX', description: 'Texas Medicaid and Medicare provider portal' },
    { name: 'Molina Healthcare of Texas', url: 'https://www.molinahealthcare.com/providers/tx/medicaid/home.aspx', state: 'TX', description: 'Texas Medicaid provider portal' },

    // Florida
    { name: 'Florida Blue', url: 'https://www.floridablue.com/providers', state: 'FL', description: 'Florida BCBS provider portal' },
    { name: 'Sunshine Health', url: 'https://www.sunshinehealth.com/providers.html', state: 'FL', description: 'Florida Medicaid managed care' },
    { name: 'Simply Healthcare Plans', url: 'https://www.simplyhealthcareplans.com/providers.html', state: 'FL', description: 'Florida health plan provider portal' },

    // New York
    { name: 'Empire BlueCross BlueShield', url: 'https://www.empireblue.com/provider', state: 'NY', description: 'New York BCBS provider portal' },
    { name: 'Fidelis Care', url: 'https://www.fideliscare.org/Provider', state: 'NY', description: 'New York health plan provider portal' },
    { name: 'Healthfirst', url: 'https://www.healthfirst.org/provider/', state: 'NY', description: 'New York provider portal' },

    // Pennsylvania
    { name: 'Independence Blue Cross', url: 'https://www.ibx.com/providers', state: 'PA', description: 'Pennsylvania BCBS provider portal' },
    { name: 'Highmark', url: 'https://www.highmark.com/providers.html', state: 'PA', description: 'Pennsylvania health plan provider portal' },

    // Illinois
    { name: 'Blue Cross Blue Shield of Illinois', url: 'https://www.bcbsil.com/provider', state: 'IL', description: 'Illinois BCBS provider portal' },
    { name: 'Meridian Health Plan', url: 'https://www.mhplan.com/providers/il.html', state: 'IL', description: 'Illinois Medicaid provider portal' },

    // Ohio
    { name: 'CareSource', url: 'https://www.caresource.com/providers/', state: 'OH', description: 'Ohio Medicaid and Medicare provider portal' },
    { name: 'Molina Healthcare of Ohio', url: 'https://www.molinahealthcare.com/providers/oh/medicaid/home.aspx', state: 'OH', description: 'Ohio Medicaid provider portal' },

    // Michigan
    { name: 'Blue Cross Blue Shield of Michigan', url: 'https://www.bcbsm.com/providers.html', state: 'MI', description: 'Michigan BCBS provider portal' },
    { name: 'Priority Health', url: 'https://www.priorityhealth.com/provider', state: 'MI', description: 'Michigan health plan provider portal' },

    // Georgia
    { name: 'Anthem Blue Cross Blue Shield Georgia', url: 'https://www.anthem.com/provider/ga', state: 'GA', description: 'Georgia BCBS provider portal' },
    { name: 'Peach State Health Plan', url: 'https://www.pshp.com/providers.html', state: 'GA', description: 'Georgia Medicaid provider portal' },

    // North Carolina
    { name: 'Blue Cross Blue Shield of North Carolina', url: 'https://www.bcbsnc.com/providers', state: 'NC', description: 'North Carolina BCBS provider portal' },
    { name: 'WellCare of North Carolina', url: 'https://www.wellcare.com/north-carolina/providers', state: 'NC', description: 'North Carolina Medicaid provider portal' },

    // New Jersey
    { name: 'Horizon Blue Cross Blue Shield', url: 'https://www.horizonblue.com/providers', state: 'NJ', description: 'New Jersey BCBS provider portal' },
    { name: 'AmeriHealth New Jersey', url: 'https://www.amerihealthnj.com/providers/', state: 'NJ', description: 'New Jersey health plan provider portal' },

    // Virginia
    { name: 'Anthem Blue Cross Blue Shield Virginia', url: 'https://www.anthem.com/provider/va', state: 'VA', description: 'Virginia BCBS provider portal' },
    { name: 'Virginia Premier', url: 'https://www.virginiapremier.com/providers/', state: 'VA', description: 'Virginia Medicaid provider portal' },

    // Washington
    { name: 'Premera Blue Cross', url: 'https://www.premera.com/provider/', state: 'WA', description: 'Washington BCBS provider portal' },
    { name: 'Molina Healthcare of Washington', url: 'https://www.molinahealthcare.com/providers/wa/medicaid/home.aspx', state: 'WA', description: 'Washington Medicaid provider portal' },

    // Massachusetts
    { name: 'Blue Cross Blue Shield of Massachusetts', url: 'https://www.bluecrossma.com/providers', state: 'MA', description: 'Massachusetts BCBS provider portal' },
    { name: 'MassHealth', url: 'https://www.mass.gov/orgs/masshealth', state: 'MA', description: 'Massachusetts Medicaid portal' },

    // Arizona
    { name: 'Blue Cross Blue Shield of Arizona', url: 'https://www.azblue.com/providers', state: 'AZ', description: 'Arizona BCBS provider portal' },
    { name: 'Health Choice Arizona', url: 'https://www.healthchoiceaz.com/providers/', state: 'AZ', description: 'Arizona Medicaid provider portal' },

    // Tennessee
    { name: 'BlueCross BlueShield of Tennessee', url: 'https://www.bcbst.com/providers/', state: 'TN', description: 'Tennessee BCBS provider portal' },
    { name: 'TennCare', url: 'https://www.tn.gov/tenncare/providers.html', state: 'TN', description: 'Tennessee Medicaid portal' },

    // Indiana
    { name: 'Anthem Blue Cross Blue Shield Indiana', url: 'https://www.anthem.com/provider/in', state: 'IN', description: 'Indiana BCBS provider portal' },
    { name: 'MDwise', url: 'https://www.mdwise.org/providers.html', state: 'IN', description: 'Indiana Medicaid provider portal' },

    // Missouri
    { name: 'Blue Cross Blue Shield of Kansas City', url: 'https://www.bluekc.com/providers', state: 'MO', description: 'Missouri BCBS provider portal' },
    { name: 'Missouri Care', url: 'https://www.missouricare.com/providers/', state: 'MO', description: 'Missouri Medicaid provider portal' },

    // Wisconsin
    { name: 'Anthem Blue Cross Blue Shield Wisconsin', url: 'https://www.anthem.com/provider/wi', state: 'WI', description: 'Wisconsin BCBS provider portal' },
    { name: 'Molina Healthcare of Wisconsin', url: 'https://www.molinahealthcare.com/providers/wi/medicaid/home.aspx', state: 'WI', description: 'Wisconsin Medicaid provider portal' },

    // Maryland
    { name: 'CareFirst BlueCross BlueShield', url: 'https://www.carefirst.com/providers/', state: 'MD', description: 'Maryland BCBS provider portal' },
    { name: 'Maryland Physicians Care', url: 'https://www.mdphysicianscare.com/providers.html', state: 'MD', description: 'Maryland Medicaid provider portal' },

    // Minnesota
    { name: 'Blue Cross Blue Shield of Minnesota', url: 'https://www.bluecrossmn.com/providers', state: 'MN', description: 'Minnesota BCBS provider portal' },
    { name: 'UCare', url: 'https://www.ucare.org/providers', state: 'MN', description: 'Minnesota health plan provider portal' },

    // Colorado
    { name: 'Anthem Blue Cross Blue Shield Colorado', url: 'https://www.anthem.com/provider/co', state: 'CO', description: 'Colorado BCBS provider portal' },
    { name: 'Colorado Access', url: 'https://www.coaccess.com/providers/', state: 'CO', description: 'Colorado Medicaid provider portal' },

    // Alabama
    { name: 'Blue Cross Blue Shield of Alabama', url: 'https://www.bcbsal.org/providers/', state: 'AL', description: 'Alabama BCBS provider portal' },
    { name: 'Alabama Medicaid', url: 'https://medicaid.alabama.gov/content/1.0_About/1.4_Providers.aspx', state: 'AL', description: 'Alabama Medicaid portal' },

    // South Carolina
    { name: 'BlueCross BlueShield of South Carolina', url: 'https://www.southcarolinablues.com/web/public/providers', state: 'SC', description: 'South Carolina BCBS provider portal' },
    { name: 'Molina Healthcare of South Carolina', url: 'https://www.molinahealthcare.com/providers/sc/medicaid/home.aspx', state: 'SC', description: 'South Carolina Medicaid provider portal' },

    // Louisiana
    { name: 'Blue Cross Blue Shield of Louisiana', url: 'https://www.bcbsla.com/providers', state: 'LA', description: 'Louisiana BCBS provider portal' },
    { name: 'Louisiana Healthcare Connections', url: 'https://www.louisianahealthconnect.com/providers.html', state: 'LA', description: 'Louisiana Medicaid provider portal' },

    // Kentucky
    { name: 'Anthem Blue Cross Blue Shield Kentucky', url: 'https://www.anthem.com/provider/ky', state: 'KY', description: 'Kentucky BCBS provider portal' },
    { name: 'Passport Health Plan', url: 'https://www.passporthealthplan.com/providers/', state: 'KY', description: 'Kentucky Medicaid provider portal' },

    // Oregon
    { name: 'Regence BlueCross BlueShield of Oregon', url: 'https://www.regence.com/provider/or', state: 'OR', description: 'Oregon BCBS provider portal' },
    { name: 'Health Share of Oregon', url: 'https://www.healthshareoregon.org/providers/', state: 'OR', description: 'Oregon Medicaid provider portal' },

    // Oklahoma
    { name: 'Blue Cross Blue Shield of Oklahoma', url: 'https://www.bcbsok.com/providers', state: 'OK', description: 'Oklahoma BCBS provider portal' },
    { name: 'SoonerCare', url: 'https://oklahoma.gov/ohca/providers.html', state: 'OK', description: 'Oklahoma Medicaid portal' },

    // Connecticut
    { name: 'Anthem Blue Cross Blue Shield Connecticut', url: 'https://www.anthem.com/provider/ct', state: 'CT', description: 'Connecticut BCBS provider portal' },
    { name: 'Husky Health Connecticut', url: 'https://portal.ct.gov/DSS/Health-And-Home-Care/HUSKY-Health-Program', state: 'CT', description: 'Connecticut Medicaid portal' },

    // Iowa
    { name: 'Wellmark Blue Cross Blue Shield', url: 'https://www.wellmark.com/provider', state: 'IA', description: 'Iowa BCBS provider portal' },
    { name: 'Iowa Total Care', url: 'https://www.iowatotalcare.com/providers.html', state: 'IA', description: 'Iowa Medicaid provider portal' },

    // Mississippi
    { name: 'Blue Cross Blue Shield of Mississippi', url: 'https://www.bcbsms.com/providers/', state: 'MS', description: 'Mississippi BCBS provider portal' },
    { name: 'Magnolia Health', url: 'https://www.magnoliahealthplan.com/providers/', state: 'MS', description: 'Mississippi Medicaid provider portal' },

    // Arkansas
    { name: 'Arkansas Blue Cross Blue Shield', url: 'https://www.arkansasbluecross.com/providers', state: 'AR', description: 'Arkansas BCBS provider portal' },
    { name: 'Arkansas Total Care', url: 'https://www.arkansastotalcare.com/providers.html', state: 'AR', description: 'Arkansas Medicaid provider portal' },

    // Kansas
    { name: 'Blue Cross Blue Shield of Kansas', url: 'https://www.bcbsks.com/providers/', state: 'KS', description: 'Kansas BCBS provider portal' },
    { name: 'Sunflower Health Plan', url: 'https://www.sunflowerhealthplan.com/providers.html', state: 'KS', description: 'Kansas Medicaid provider portal' },

    // Utah
    { name: 'SelectHealth', url: 'https://selecthealth.org/providers', state: 'UT', description: 'Utah health plan provider portal' },
    { name: 'Molina Healthcare of Utah', url: 'https://www.molinahealthcare.com/providers/ut/medicaid/home.aspx', state: 'UT', description: 'Utah Medicaid provider portal' },

    // Nevada
    { name: 'Anthem Blue Cross Blue Shield Nevada', url: 'https://www.anthem.com/provider/nv', state: 'NV', description: 'Nevada BCBS provider portal' },
    { name: 'Health Plan of Nevada', url: 'https://www.healthplanofnevada.com/providers', state: 'NV', description: 'Nevada health plan provider portal' },

    // New Mexico
    { name: 'Blue Cross Blue Shield of New Mexico', url: 'https://www.bcbsnm.com/providers/', state: 'NM', description: 'New Mexico BCBS provider portal' },
    { name: 'Western Sky Community Care', url: 'https://www.westernskycommunitycare.com/providers/', state: 'NM', description: 'New Mexico Medicaid provider portal' },

    // West Virginia
    { name: 'Highmark Blue Cross Blue Shield West Virginia', url: 'https://www.highmarkbcbswv.com/providers/', state: 'WV', description: 'West Virginia BCBS provider portal' },
    { name: 'The Health Plan', url: 'https://www.healthplan.org/providers', state: 'WV', description: 'West Virginia health plan provider portal' },

    // Nebraska
    { name: 'Blue Cross Blue Shield of Nebraska', url: 'https://www.nebraskablue.com/providers', state: 'NE', description: 'Nebraska BCBS provider portal' },
    { name: 'Nebraska Total Care', url: 'https://www.nebraskatotalcare.com/providers.html', state: 'NE', description: 'Nebraska Medicaid provider portal' },

    // Idaho
    { name: 'Blue Cross of Idaho', url: 'https://www.bcidaho.com/providers/', state: 'ID', description: 'Idaho BCBS provider portal' },
    { name: 'Idaho Medicaid', url: 'https://healthandwelfare.idaho.gov/providers', state: 'ID', description: 'Idaho Medicaid portal' },

    // Hawaii
    { name: 'Hawaii Medical Service Association', url: 'https://www.hmsa.com/providers/', state: 'HI', description: 'Hawaii BCBS provider portal' },
    { name: 'AlohaCare', url: 'https://www.alohacare.org/providers/', state: 'HI', description: 'Hawaii Medicaid provider portal' },

    // Maine
    { name: 'Anthem Blue Cross Blue Shield Maine', url: 'https://www.anthem.com/provider/me', state: 'ME', description: 'Maine BCBS provider portal' },
    { name: 'MaineCare', url: 'https://www.maine.gov/dhhs/ofi/providers', state: 'ME', description: 'Maine Medicaid portal' },

    // New Hampshire
    { name: 'Anthem Blue Cross Blue Shield New Hampshire', url: 'https://www.anthem.com/provider/nh', state: 'NH', description: 'New Hampshire BCBS provider portal' },
    { name: 'NH Healthy Families', url: 'https://www.nhhealthyfamilies.com/providers.html', state: 'NH', description: 'New Hampshire Medicaid provider portal' },

    // Rhode Island
    { name: 'Blue Cross Blue Shield of Rhode Island', url: 'https://www.bcbsri.com/providers', state: 'RI', description: 'Rhode Island BCBS provider portal' },
    { name: 'Neighborhood Health Plan of Rhode Island', url: 'https://www.nhpri.org/providers/', state: 'RI', description: 'Rhode Island Medicaid provider portal' },

    // Montana
    { name: 'Blue Cross Blue Shield of Montana', url: 'https://www.bcbsmt.com/providers/', state: 'MT', description: 'Montana BCBS provider portal' },
    { name: 'Montana Medicaid', url: 'https://dphhs.mt.gov/MontanaHealthcarePrograms/ProviderSupport', state: 'MT', description: 'Montana Medicaid portal' },

    // Delaware
    { name: 'Highmark Blue Cross Blue Shield Delaware', url: 'https://www.highmarkbcbsde.com/providers/', state: 'DE', description: 'Delaware BCBS provider portal' },
    { name: 'Delaware Medicaid', url: 'https://dhss.delaware.gov/dhss/dmma/providers.html', state: 'DE', description: 'Delaware Medicaid portal' },

    // South Dakota
    { name: 'Wellmark Blue Cross Blue Shield South Dakota', url: 'https://www.wellmark.com/provider', state: 'SD', description: 'South Dakota BCBS provider portal' },
    { name: 'South Dakota Medicaid', url: 'https://dss.sd.gov/medicaid/providers/', state: 'SD', description: 'South Dakota Medicaid portal' },

    // North Dakota
    { name: 'Blue Cross Blue Shield of North Dakota', url: 'https://www.bcbsnd.com/providers', state: 'ND', description: 'North Dakota BCBS provider portal' },
    { name: 'North Dakota Medicaid', url: 'https://www.nd.gov/dhs/services/medicalserv/medicaid/providers.html', state: 'ND', description: 'North Dakota Medicaid portal' },

    // Alaska
    { name: 'Premera Blue Cross Blue Shield Alaska', url: 'https://www.premera.com/provider/', state: 'AK', description: 'Alaska BCBS provider portal' },
    { name: 'Alaska Medicaid', url: 'http://dhss.alaska.gov/dhcs/Pages/providers/default.aspx', state: 'AK', description: 'Alaska Medicaid portal' },

    // Vermont
    { name: 'Blue Cross Blue Shield of Vermont', url: 'https://www.bcbsvt.com/providers', state: 'VT', description: 'Vermont BCBS provider portal' },
    { name: 'Vermont Medicaid', url: 'https://dvha.vermont.gov/providers', state: 'VT', description: 'Vermont Medicaid portal' },

    // Wyoming
    { name: 'Blue Cross Blue Shield of Wyoming', url: 'https://www.bcbswy.com/providers/', state: 'WY', description: 'Wyoming BCBS provider portal' },
    { name: 'Wyoming Medicaid', url: 'https://health.wyo.gov/healthcarefin/medicaid/providers-2/', state: 'WY', description: 'Wyoming Medicaid portal' },

    // District of Columbia
    { name: 'CareFirst BlueCross BlueShield DC', url: 'https://www.carefirst.com/providers/', state: 'DC', description: 'DC BCBS provider portal' },
    { name: 'DC Medicaid', url: 'https://dhcf.dc.gov/service/provider-information', state: 'DC', description: 'District of Columbia Medicaid portal' }
];

// ===== APPLICATION STATE =====
class PayerPortalApp {
    constructor() {
        this.portals = [];
        this.filteredPortals = [];
        this.currentFilter = 'all';
        this.currentSearch = '';

        this.init();
    }

    init() {
        this.loadPortals();
        this.populateStateSelects();
        this.attachEventListeners();
        this.renderPortals();
    }

    // Load portals from localStorage or use defaults
    loadPortals() {
        const savedPortals = localStorage.getItem('customPortals');
        const customPortals = savedPortals ? JSON.parse(savedPortals) : [];

        // Combine default and custom portals
        this.portals = [...DEFAULT_PORTALS, ...customPortals.map(p => ({ ...p, isCustom: true }))];
        this.filteredPortals = [...this.portals];
    }

    // Save custom portals to localStorage
    saveCustomPortals() {
        const customPortals = this.portals.filter(p => p.isCustom);
        localStorage.setItem('customPortals', JSON.stringify(customPortals));
    }

    // Populate state select dropdowns
    populateStateSelects() {
        const stateFilter = document.getElementById('stateFilter');
        const portalState = document.getElementById('portalState');

        // Add Federal option
        const federalOption = document.createElement('option');
        federalOption.value = 'Federal';
        federalOption.textContent = 'Federal';
        portalState.appendChild(federalOption);

        // Add National option
        const nationalOption = document.createElement('option');
        nationalOption.value = 'National';
        nationalOption.textContent = 'National';
        portalState.appendChild(nationalOption);

        // Add all states
        US_STATES.forEach(state => {
            // For filter dropdown
            const filterOption = document.createElement('option');
            filterOption.value = state.code;
            filterOption.textContent = state.name;
            stateFilter.appendChild(filterOption);

            // For add portal dropdown
            const portalOption = document.createElement('option');
            portalOption.value = state.code;
            portalOption.textContent = state.name;
            portalState.appendChild(portalOption);
        });
    }

    // Attach event listeners
    attachEventListeners() {
        // Search input
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.currentSearch = e.target.value.toLowerCase();
            this.filterPortals();
        });

        // State filter
        const stateFilter = document.getElementById('stateFilter');
        stateFilter.addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.filterPortals();
        });

        // Add portal button
        const addPortalBtn = document.getElementById('addPortalBtn');
        addPortalBtn.addEventListener('click', () => this.openModal());

        // Close modal button
        const closeModalBtn = document.getElementById('closeModalBtn');
        closeModalBtn.addEventListener('click', () => this.closeModal());

        // Cancel button
        const cancelBtn = document.getElementById('cancelBtn');
        cancelBtn.addEventListener('click', () => this.closeModal());

        // Modal overlay click
        const modalOverlay = document.querySelector('.modal-overlay');
        modalOverlay.addEventListener('click', () => this.closeModal());

        // Form submission
        const addPortalForm = document.getElementById('addPortalForm');
        addPortalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addPortal();
        });

        // ESC key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    // Filter portals based on search and state
    filterPortals() {
        this.filteredPortals = this.portals.filter(portal => {
            const matchesSearch = !this.currentSearch ||
                portal.name.toLowerCase().includes(this.currentSearch) ||
                portal.state.toLowerCase().includes(this.currentSearch) ||
                (portal.description && portal.description.toLowerCase().includes(this.currentSearch));

            const matchesFilter = this.currentFilter === 'all' ||
                portal.state === this.currentFilter ||
                portal.state === 'Federal' ||
                portal.state === 'National';

            return matchesSearch && matchesFilter;
        });

        this.renderPortals();
    }

    // Render portals grouped by state
    renderPortals() {
        const container = document.getElementById('portalContainer');
        const noResults = document.getElementById('noResults');

        if (this.filteredPortals.length === 0) {
            container.innerHTML = '';
            noResults.style.display = 'block';
            return;
        }

        noResults.style.display = 'none';

        // Group portals by state
        const groupedPortals = this.filteredPortals.reduce((acc, portal) => {
            const state = portal.state;
            if (!acc[state]) {
                acc[state] = [];
            }
            acc[state].push(portal);
            return acc;
        }, {});

        // Sort states (Federal first, then National, then alphabetically)
        const sortedStates = Object.keys(groupedPortals).sort((a, b) => {
            if (a === 'Federal') return -1;
            if (b === 'Federal') return 1;
            if (a === 'National') return -1;
            if (b === 'National') return 1;
            return this.getStateName(a).localeCompare(this.getStateName(b));
        });

        // Render grouped portals
        container.innerHTML = sortedStates.map(stateCode => {
            const portals = groupedPortals[stateCode];
            const stateName = this.getStateName(stateCode);

            return `
                <div class="state-group">
                    <div class="state-header">
                        <h2 class="state-name">${stateName}</h2>
                        <span class="state-count">${portals.length} ${portals.length === 1 ? 'portal' : 'portals'}</span>
                    </div>
                    <div class="portals-grid">
                        ${portals.map(portal => this.createPortalCard(portal)).join('')}
                    </div>
                </div>
            `;
        }).join('');

        // Attach delete button listeners
        this.attachDeleteListeners();
    }

    // Create portal card HTML
    createPortalCard(portal) {
        const initials = portal.name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase();
        const stateName = this.getStateName(portal.state);

        return `
            <div class="portal-card" onclick="window.open('${portal.url}', '_blank')">
                ${portal.isCustom ? '<span class="custom-badge">Custom</span>' : ''}
                <div class="portal-header">
                    <div class="portal-icon">${initials}</div>
                    ${portal.isCustom ? `
                        <div class="portal-actions" onclick="event.stopPropagation()">
                            <button class="icon-btn delete-btn" data-portal="${portal.name}" data-state="${portal.state}">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </button>
                        </div>
                    ` : ''}
                </div>
                <div class="portal-content">
                    <h3 class="portal-name">${portal.name}</h3>
                    ${portal.description ? `<p class="portal-description">${portal.description}</p>` : ''}
                </div>
                <div class="portal-footer">
                    <span class="portal-state">${stateName}</span>
                    <a href="${portal.url}" class="portal-link" target="_blank" onclick="event.stopPropagation()">
                        Visit Portal
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </a>
                </div>
            </div>
        `;
    }

    // Get full state name from code
    getStateName(code) {
        if (code === 'Federal') return 'Federal';
        if (code === 'National') return 'National';
        const state = US_STATES.find(s => s.code === code);
        return state ? state.name : code;
    }

    // Open add portal modal
    openModal() {
        const modal = document.getElementById('addPortalModal');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close add portal modal
    closeModal() {
        const modal = document.getElementById('addPortalModal');
        modal.classList.remove('active');
        document.body.style.overflow = '';

        // Reset form
        document.getElementById('addPortalForm').reset();
    }

    // Add new portal
    addPortal() {
        const name = document.getElementById('payerName').value.trim();
        const url = document.getElementById('portalUrl').value.trim();
        const state = document.getElementById('portalState').value;
        const description = document.getElementById('portalDescription').value.trim();

        if (!name || !url || !state) {
            alert('Please fill in all required fields');
            return;
        }

        // Validate URL
        try {
            new URL(url);
        } catch (e) {
            alert('Please enter a valid URL');
            return;
        }

        // Create new portal
        const newPortal = {
            name,
            url,
            state,
            description,
            isCustom: true
        };

        // Add to portals array
        this.portals.push(newPortal);
        this.saveCustomPortals();
        this.filterPortals();
        this.closeModal();

        // Show success message
        this.showNotification('Portal added successfully!');
    }

    // Attach delete button listeners
    attachDeleteListeners() {
        const deleteButtons = document.querySelectorAll('.delete-btn');
        deleteButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const portalName = btn.getAttribute('data-portal');
                const portalState = btn.getAttribute('data-state');
                this.deletePortal(portalName, portalState);
            });
        });
    }

    // Delete custom portal
    deletePortal(name, state) {
        if (confirm(`Are you sure you want to delete "${name}"?`)) {
            this.portals = this.portals.filter(p => !(p.name === name && p.state === state && p.isCustom));
            this.saveCustomPortals();
            this.filterPortals();
            this.showNotification('Portal deleted successfully!');
        }
    }

    // Show notification
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, hsl(220, 90%, 56%), hsl(280, 70%, 60%));
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.75rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);
            z-index: 10000;
            font-family: var(--font-family);
            font-weight: 600;
            animation: slideInRight 0.3s ease-out;
        `;
        notification.textContent = message;

        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PayerPortalApp();
});
