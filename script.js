const appData = { 
            translations: { 
                en: { title: "Agri-Sense", instruction: "Select your location and crop type to get a detailed agricultural recommendation.", noLocationSelected: "No location selected.", fetchingLocation: "Fetching location details...", errorLocation: "Error: Could not determine location name.", selectMonth: "Select Month:", getRecommendation: "Get Recommendation", recoFor: "Crop Recommendation for", soilType: "Soil Type:", rainfallThisSeason: "Rainfall During Growing Season:", recCrop: "Recommended Crop:", trendyVariety: "Popular High-Yield Variety:", bestSeason: "Best Season:", totalWater: "Total Water Requirement:", effectiveRainfall: "Effective Rainfall:", irrigationNeeded: "Irrigation Needed:", expectedYield: "Expected Yield:", totalInvestment: "Estimated Total Investment:", fertilizer: "Fertilizer Requirement (per hectare):", pesticides: "Commonly Used Pesticides (per hectare):", noReco: "Sorry, no recommendation is available for the selected category, season, and location.", noData: "Sorry, no data available for your selected location.", units: { mm: "mm", kg: "kg", kgPerHa: "kg/hectare", inrPerHa: "INR/hectare", inr: "INR" }, months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], searchPlaceholder: "e.g., Mumbai, Patna, Jaipur", searchBtn: "Search", noSearchResults: "Sorry, we could not find that location. Please try a different name.", showCities: "Show Available Cities", hideCities: "Hide Available Cities", selectedLocation: "Selected Location:", category: "Category:", all: "All", crops: "Crops", vegetables: "Vegetables", fruits: "Fruits", marketPrice: "Market Price (per kg):", calculateProfit: "Calculate Profit", potentialProfit: "Potential Profit:", govtPriceLabel: "Current Govt. Price (MSP/FRP):", profitAtGovtPrice: "Profit at Govt. Price:" }, 
                hi: { title: "एग्री-सेंस", instruction: "विस्तृत कृषि सिफारिश प्राप्त करने के लिए अपना स्थान और फसल का प्रकार चुनें।", noLocationSelected: "कोई स्थान नहीं चुना गया।", fetchingLocation: "स्थान का विवरण प्राप्त कर रहा है...", errorLocation: "त्रुटि: स्थान का नाम निर्धारित नहीं किया जा सका।", selectMonth: "महीना चुनें:", getRecommendation: "सलाह पाएं", recoFor: "के लिए फसल की सिफारिश", soilType: "मिट्टी का प्रकार:", rainfallThisSeason: "बढ़ते मौसम के दौरान वर्षा:", recCrop: "अनुशंसित फसल:", trendyVariety: "लोकप्रिय उच्च उपज वाली किस्म:", bestSeason: "सबसे अच्छा मौसम:", totalWater: "कुल पानी की आवश्यकता:", effectiveRainfall: "प्रभावी वर्षा:", irrigationNeeded: "सिंचाई की आवश्यकता:", expectedYield: "अपेक्षित उपज:", totalInvestment: "अनुमानित कुल निवेश:", fertilizer: "उर्वरक की आवश्यकता (प्रति हेक्टेयर):", pesticides: "आमतौर पर उपयोग किए जाने वाले कीटनाशक (प्रति हेक्टेयर):", noReco: "क्षमा करें, चुने गए श्रेणी, मौसम और स्थान के लिए कोई सिफारिश उपलब्ध नहीं है।", noData: "क्षमा करें, आपके चुने हुए स्थान के लिए कोई डेटा उपलब्ध नहीं है।", units: { mm: "मिमी", kg: "किग्रा", kgPerHa: "किग्रा/हेक्टेयर", inrPerHa: "रुपये/हेक्टेयर", inr: "रुपये" }, months: ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"], searchPlaceholder: "उदाहरण: मुंबई, पटना, जयपुर", searchBtn: "खोजें", noSearchResults: "क्षमा करें, हम वह स्थान नहीं ढूंढ पाए। कृपया एक अलग नाम का प्रयास करें।", showCities: "उपलब्ध शहरों को दिखाएं", hideCities: "उपलब्ध शहरों को छिपाएं", selectedLocation: "चुना गया स्थान:", category: "श्रेणी:", all: "सब", crops: "फसलें", vegetables: "सब्जियां", fruits: "फल", marketPrice: "बाजार मूल्य (प्रति किलो):", calculateProfit: "लाभ की गणना करें", potentialProfit: "संभावित लाभ:", govtPriceLabel: "वर्तमान सरकारी मूल्य (MSP/FRP):", profitAtGovtPrice: "सरकारी मूल्य पर लाभ:" } 
            }, 
            govtPrices: { "sugarcane": 340, "wheat": 2275, "paddy": 2300, "maize": 2225, "pulses": 7550, "cotton": 7020, "jute": 5335, "groundnut": 6783, "millets": 2500, "barley": 1850 },
            locationData: { 
                "delhi": {"soil_type": "alluvial", "monthly_rainfall": [15, 18, 13, 10, 25, 80, 200, 220, 120, 20, 5, 8]},
                "mumbai": {"soil_type": "black", "monthly_rainfall": [2, 1, 1, 2, 20, 500, 700, 500, 300, 90, 10, 2]},
                "chennai": {"soil_type": "red", "monthly_rainfall": [25, 15, 15, 25, 40, 55, 100, 120, 140, 270, 350, 150]},
                "kolkata": {"soil_type": "alluvial", "monthly_rainfall": [10, 20, 35, 50, 130, 280, 340, 330, 260, 150, 30, 5]},
                "jaipur": {"soil_type": "desert", "monthly_rainfall": [5, 4, 3, 6, 18, 65, 200, 210, 80, 15, 4, 3]},
                "bangalore": {"soil_type": "red", "monthly_rainfall": [5, 8, 15, 45, 100, 70, 110, 140, 180, 160, 50, 15]},
                "patna": {"soil_type": "alluvial", "monthly_rainfall": [15, 10, 8, 10, 40, 150, 300, 320, 220, 50, 8, 5]},
                "hyderabad": {"soil_type": "black", "monthly_rainfall": [5, 8, 12, 25, 35, 110, 160, 150, 180, 90, 20, 5]},
                "ahmedabad": {"soil_type": "black", "monthly_rainfall": [1, 1, 0, 1, 10, 100, 250, 200, 120, 15, 5, 1]},
                "lucknow": {"soil_type": "alluvial", "monthly_rainfall": [20, 18, 10, 8, 25, 120, 280, 290, 180, 40, 5, 8]},
                "pune": {"soil_type": "black", "monthly_rainfall": [1, 0, 2, 12, 35, 120, 180, 120, 140, 80, 15, 5]},
                "cochin": {"soil_type": "laterite", "monthly_rainfall": [25, 20, 40, 100, 280, 650, 750, 500, 300, 280, 150, 50]},
                "guwahati": {"soil_type": "alluvial", "monthly_rainfall": [15, 25, 60, 180, 280, 320, 350, 280, 200, 100, 20, 10]},
                "amritsar": {"soil_type": "alluvial", "monthly_rainfall": [25, 30, 25, 15, 20, 60, 200, 180, 80, 20, 8, 12]},
                "ludhiana": {"soil_type": "alluvial", "monthly_rainfall": [28, 32, 28, 18, 25, 70, 220, 200, 90, 25, 10, 15]},
                "nagpur": {"soil_type": "black", "monthly_rainfall": [10, 12, 15, 8, 20, 180, 300, 280, 160, 50, 10, 8]},
                "bengaluru": {"soil_type": "red", "monthly_rainfall": [5, 8, 15, 45, 100, 70, 110, 140, 180, 160, 50, 15]},
                "mysore": {"soil_type": "red", "monthly_rainfall": [8, 10, 20, 50, 120, 80, 90, 100, 150, 130, 40, 10]},
                "thiruvananthapuram": {"soil_type": "laterite", "monthly_rainfall": [20, 30, 50, 120, 250, 350, 250, 180, 160, 280, 200, 70]},
                "kochi": {"soil_type": "laterite", "monthly_rainfall": [25, 20, 40, 100, 280, 650, 750, 500, 300, 280, 150, 50]},
                "chandigarh": {"soil_type": "alluvial", "monthly_rainfall": [35, 30, 25, 15, 30, 120, 280, 290, 150, 30, 10, 20]},
                "indore": {"soil_type": "black", "monthly_rainfall": [5, 3, 2, 3, 15, 130, 280, 260, 150, 35, 10, 5]},
                "bhopal": {"soil_type": "black", "monthly_rainfall": [10, 8, 5, 4, 18, 140, 320, 300, 170, 30, 12, 8]},
                "shimla": {"soil_type": "forest", "monthly_rainfall": [60, 50, 45, 30, 40, 150, 350, 340, 150, 40, 10, 25]},
                "srinagar": {"soil_type": "alluvial", "monthly_rainfall": [70, 75, 90, 95, 70, 40, 60, 65, 50, 35, 20, 40]},
                "dehradun": {"soil_type": "alluvial", "monthly_rainfall": [50, 55, 40, 25, 50, 220, 550, 540, 250, 40, 10, 20]},
                "rishikesh": {"soil_type": "alluvial", "monthly_rainfall": [55, 60, 45, 30, 55, 230, 560, 550, 260, 45, 15, 25]},
                "ghaziabad": {"soil_type": "alluvial", "monthly_rainfall": [18, 20, 15, 12, 28, 85, 210, 230, 125, 22, 6, 10]}
            },
            monthSeasonMap: { 1: "winter", 2: "winter", 3: "spring", 4: "pre-monsoon", 5: "pre-monsoon", 6: "monsoon", 7: "monsoon", 8: "monsoon", 9: "post-monsoon", 10: "post-monsoon", 11: "autumn", 12: "winter" }, 
            cropSeasonality: {
                "monsoon": { "alluvial": {"field_crop": "paddy", "vegetable": ["brinjal", "tomato"], "fruit": "banana"}, "red": {"field_crop": "millets", "vegetable": ["tomato"], "fruit": "guava"}, "black": {"field_crop": "cotton", "vegetable": ["tomato", "brinjal"], "fruit": "guava"}, "laterite": {"field_crop": "tea", "vegetable": ["brinjal"], "fruit": "cashew"}, "desert": {"field_crop": "millets"}, "forest": {"vegetable": ["cabbage", "tomato"], "fruit": "mango"}, "peaty": {"field_crop": "jute"} },
                "winter": { "alluvial": {"field_crop": "wheat", "vegetable": ["potato", "cabbage"], "fruit": "guava"}, "red": {"field_crop": "pulses", "vegetable": ["tomato"], "fruit": "citrus"}, "black": {"field_crop": "wheat", "vegetable": ["potato", "cabbage"], "fruit": "citrus"}, "desert": {"field_crop": "barley", "vegetable": ["potato"]} },
                "spring": { "alluvial": {"vegetable": ["brinjal", "tomato"], "field_crop": "maize"}, "red": {"vegetable": ["tomato"]}, "black": {"vegetable": ["tomato"], "fruit": "banana"} },
                "pre-monsoon": { "alluvial": {"field_crop": "maize", "vegetable": ["brinjal"], "fruit": "guava"}, "red": {"field_crop": "groundnut", "vegetable": ["tomato"], "fruit": "banana"}, "black": {"field_crop": "sugarcane", "vegetable": ["tomato"], "fruit": "banana"} },
                "post-monsoon": { "alluvial": {"field_crop": "sugarcane", "vegetable": ["potato", "cabbage"], "fruit": "guava"}, "red": {"field_crop": "pulses", "vegetable": ["tomato"], "fruit": "citrus"}, "black": {"vegetable": ["potato"], "fruit": "citrus"} },
                "autumn": { "alluvial": {"fruit": "mango", "vegetable": ["potato"]}, "red": {"fruit": "guava"}, "black": {"fruit": "citrus"} }
            },
            cropVarieties: { "paddy": { name: "Pusa Basmati 1121", description: "A popular high-yield, long-grain aromatic rice." }, "wheat": { name: "HD-2967", description: "A widely grown variety known for its high yield and disease resistance." }, "cotton": { name: "Bt Cotton (Bollgard II)", description: "Genetically modified variety, resistant to bollworms." }, "maize": { name: "Pioneer 3396", description: "A popular hybrid known for high yields and good grain quality." }, "sugarcane": { name: "Co 0238 (Karan 4)", description: "A high-yielding and high-sugar content variety that has revolutionized sugarcane farming." }, "millets": { name: "Dhanshakti (HHB 299)", description: "A high-iron and high-zinc biofortified pearl millet variety." }, "pulses": { name: "Pusa Arhar 16", description: "A short-duration pigeon pea variety suitable for early maturation." }, "barley": { name: "BH-393", description: "A high-yielding feed barley variety." }, "jute": { name: "JRO-524 (Navin)", description: "A popular high-yielding variety of Tossa jute." }, "tea": { name: "Clonal TV1", description: "A high-quality tea clone known for its bright liquor and strong flavor." }, "coffee": { name: "Arabica - Selection 795", description: "Known for its superior quality, high yield, and resistance to leaf rust." }, "cashew": { name: "VRI-3", description: "A high-yield hybrid cashew variety." }, "groundnut": { name: "Kadiri-6", description: "A popular variety with high oil content and drought tolerance." }, "citrus": { name: "Nagpur Mandarin", description: "A famous orange variety known for its loose skin and sweet-sour taste." }, "cabbage": { name: "Golden Acre", description: "An early maturing, popular variety for commercial cultivation." }, "mango": { name: "Dasheri", description: "A sweet and aromatic mango variety, famous in North India." }, "tomato": { name: "Pusa Ruby", description: "A popular variety suitable for both fresh market and processing." }, "potato": { name: "Kufri Jyoti", description: "A medium-maturing, high-yielding variety, resistant to late blight." }, "brinjal": { name: "Pusa Kranti", description: "A high-yielding variety with long, purple fruits." }, "banana": { name: "Grand Naine", description: "A popular high-yielding commercial variety." }, "guava": { name: "Allahabad Safeda", description: "A well-known variety with a sweet taste and white pulp." } }, 
            cropInfo: { 
                "paddy": {"WR": 1200, "duration_months": 4, "N": 82, "P2O5": 24, "K2O": 13, "yield_kg_per_ha": 6740, "investment": 50000, "pesticides": [{name: "Chlorantraniliprole", quantity: "200 ml/ha"}, {name: "Emamectin Benzoate", quantity: "100 g/ha"}, {name: "Neem oil", quantity: "1 L/ha"}]}, 
                "wheat": {"WR": 500, "duration_months": 5, "N": 100, "P2O5": 30, "K2O": 7, "yield_kg_per_ha": 3531, "investment": 45000, "pesticides": [{name: "Metribuzin", quantity: "250 g/ha"}, {name: "Pendimethalin", quantity: "1 L/ha"}, {name: "Chlorantraniliprole", quantity: "150 ml/ha"}]}, 
                "maize": {"WR": 600, "duration_months": 4, "N": 42, "P2O5": 15, "K2O": 4, "yield_kg_per_ha": 2500, "investment": 40000, "pesticides": [{name: "Atrazine", quantity: "1 kg/ha"}, {name: "Pendimethalin", quantity: "1 L/ha"}, {name: "Cypermethrin", quantity: "250 ml/ha"}]}, 
                "sugarcane": {"WR": 1800, "duration_months": 12, "N": 150, "P2O5": 50, "K2O": 60, "yield_kg_per_ha": 80000, "investment": 90000, "pesticides": [{name: "Chlorantraniliprole", quantity: "400 ml/ha"}, {name: "Thiamethoxam", quantity: "200 g/ha"}, {name: "Fipronil", quantity: "500 ml/ha"}]}, 
                "millets": {"WR": 400, "duration_months": 3, "N": 30, "P2O5": 20, "K2O": 10, "yield_kg_per_ha": 400, "investment": 25000, "pesticides": [{name: "Imidacloprid", quantity: "100 ml/ha"}, {name: "Chlorpyrifos", quantity: "500 ml/ha"}, {name: "Neem oil", quantity: "1 L/ha"}]}, 
                "pulses": {"WR": 350, "duration_months": 4, "N": 20, "P2O5": 40, "K2O": 20, "yield_kg_per_ha": 800, "investment": 30000, "pesticides": [{name: "Monocrotophos", quantity: "500 ml/ha"}, {name: "Lambda-cyhalothrin", quantity: "200 ml/ha"}, {name: "Indoxacarb", quantity: "200 ml/ha"}]}, 
                "groundnut": {"WR": 550, "duration_months": 4, "N": 40, "P2O5": 60, "K2O": 40, "yield_kg_per_ha": 1500, "investment": 40000, "pesticides": [{name: "Carbendazim", quantity: "500 g/ha"}, {name: "Mancozeb", quantity: "1 kg/ha"}, {name: "Chlorpyrifos", quantity: "1 L/ha"}]}, 
                "cotton": {"WR": 700, "duration_months": 6, "N": 100, "P2O5": 50, "K2O": 50, "yield_kg_per_ha": 338, "investment": 60000, "pesticides": [{name: "Thiamethoxam", quantity: "100 g/ha"}, {name: "Imidacloprid", quantity: "100 ml/ha"}, {name: "Flonicamid", quantity: "150 g/ha"}]}, 
                "tea": {"WR": 1500, "duration_months": 12, "N": 200, "P2O5": 100, "K2O": 100, "yield_kg_per_ha": 2600, "investment": 120000, "pesticides": [{name: "Chlorpyrifos", quantity: "1 L/ha"}, {name: "Ethion", quantity: "1 L/ha"}, {name: "Cypermethrin", quantity: "300 ml/ha"}]}, 
                "coffee": {"WR": 1300, "duration_months": 12, "N": 150, "P2O5": 50, "K2O": 50, "yield_kg_per_ha": 800, "investment": 150000, "pesticides": [{name: "Copper Oxychloride", quantity: "2 kg/ha"}, {name: "Carbendazim", quantity: "500 g/ha"}, {name: "Chlorpyrifos", quantity: "1 L/ha"}]}, 
                "cashew": {"WR": 800, "duration_months": 12, "N": 80, "P2O5": 40, "K2O": 40, "yield_kg_per_ha": 800, "investment": 80000, "pesticides": [{name: "Profenofos", quantity: "1 L/ha"}, {name: "Chlorpyrifos", quantity: "1.5 L/ha"}, {name: "Lambda-cyhalothrin", quantity: "250 ml/ha"}]}, 
                "barley": {"WR": 400, "duration_months": 4, "N": 60, "P2O5": 30, "K2O": 20, "yield_kg_per_ha": 1500, "investment": 35000, "pesticides": [{name: "Metribuzin", quantity: "200 g/ha"}, {name: "Pendimethalin", quantity: "1 L/ha"}, {name: "2,4-D", quantity: "500 ml/ha"}]}, 
                "jute": {"WR": 1200, "duration_months": 4, "N": 80, "P2O5": 40, "K2O": 40, "yield_kg_per_ha": 2500, "investment": 45000, "pesticides": [{name: "Chlorpyrifos", quantity: "1 L/ha"}, {name: "Cypermethrin", quantity: "400 ml/ha"}, {name: "Quinalphos", quantity: "750 ml/ha"}]}, 
                "citrus": {"WR": 1000, "duration_months": 12, "N": 100, "P2O5": 50, "K2O": 60, "yield_kg_per_ha": 15000, "investment": 70000, "pesticides": [{name: "Imidacloprid", quantity: "200 ml/ha"}, {name: "Dimethoate", quantity: "750 ml/ha"}, {name: "Mancozeb", quantity: "1.5 kg/ha"}]}, 
                "cabbage": {"WR": 500, "duration_months": 3, "N": 120, "P2O5": 60, "K2O": 80, "yield_kg_per_ha": 25000, "investment": 35000, "pesticides": [{name: "Neem Oil", quantity: "1.5 L/ha"}, {name: "Azadirachtin", quantity: "500 ml/ha"}, {name: "Cypermethrin", quantity: "200 ml/ha"}]}, 
                "mango": {"WR": 1000, "duration_months": 12, "N": 100, "P2O5": 50, "K2O": 60, "yield_kg_per_ha": 10000, "investment": 65000, "pesticides": [{name: "Carbendazim", quantity: "1 kg/ha"}, {name: "Mancozeb", quantity: "1.5 kg/ha"}, {name: "Imidacloprid", quantity: "200 ml/ha"}]}, 
                "tomato": {"WR": 500, "duration_months": 3, "N": 100, "P2O5": 60, "K2O": 60, "yield_kg_per_ha": 25000, "investment": 40000, "pesticides": [{name: "Imidacloprid", quantity: "150 ml/ha"}, {name: "Mancozeb", quantity: "1 kg/ha"}, {name: "Spinosad", quantity: "100 ml/ha"}]}, 
                "potato": {"WR": 600, "duration_months": 4, "N": 120, "P2O5": 80, "K2O": 100, "yield_kg_per_ha": 20000, "investment": 55000, "pesticides": [{name: "Mancozeb", quantity: "1.5 kg/ha"}, {name: "Chlorpyrifos", quantity: "1 L/ha"}, {name: "Phorate", quantity: "10 kg/ha"}]}, 
                "brinjal": {"WR": 400, "duration_months": 4, "N": 100, "P2O5": 50, "K2O": 50, "yield_kg_per_ha": 30000, "investment": 38000, "pesticides": [{name: "Cypermethrin", quantity: "250 ml/ha"}, {name: "Imidacloprid", quantity: "150 ml/ha"}, {name: "Emamectin Benzoate", quantity: "100 g/ha"}]}, 
                "banana": {"WR": 2000, "duration_months": 12, "N": 200, "P2O5": 60, "K2O": 300, "yield_kg_per_ha": 40000, "investment": 85000, "pesticides": [{name: "Carbendazim", quantity: "500 g/ha"}, {name: "Chlorpyrifos", quantity: "1 L/ha"}, {name: "Monocrotophos", quantity: "500 ml/ha"}]}, 
                "guava": {"WR": 1000, "duration_months": 12, "N": 100, "P2O5": 40, "K2O": 40, "yield_kg_per_ha": 15000, "investment": 60000, "pesticides": [{name: "Lambda-cyhalothrin", quantity: "200 ml/ha"}, {name: "Mancozeb", quantity: "1.5 kg/ha"}, {name: "Dimethoate", quantity: "750 ml/ha"}]} 
            } 
        };

        const AgriSenseApp = {
            state: { currentLanguage: 'en', map: null, marker: null, recommendedCrop: null, recommendedVariety: null },
            elements: {},

            init() {
                this.cacheElements(); this.initMap(); this.attachEventListeners(); this.updateUI(); this.populateMonthSelector(); this.elements.currentMonth.value = new Date().getMonth() + 1; this.updateMapAndLocation(28.6692, 77.4538);
            },
            cacheElements() { this.elements = { languageSelector: document.getElementById('languageSelector'), appTitle: document.getElementById('appTitle'), appInstruction: document.getElementById('appInstruction'), locationInput: document.getElementById('locationInput'), searchBtn: document.getElementById('searchBtn'), toggleCitiesBtn: document.getElementById('toggleCitiesBtn'), cityListContainer: document.getElementById('cityListContainer'), cityList: document.getElementById('cityList'), selectedLocation: document.getElementById('selectedLocation'), monthLabel: document.getElementById('monthLabel'), currentMonth: document.getElementById('currentMonth'), categoryLabel: document.getElementById('categoryLabel'), allLabel: document.getElementById('allLabel'), cropsLabel: document.getElementById('cropsLabel'), vegetablesLabel: document.getElementById('vegetablesLabel'), fruitsLabel: document.getElementById('fruitsLabel'), getRecommendationBtn: document.getElementById('getRecommendationBtn'), results: document.getElementById('results'), error: document.getElementById('error'), loadingSpinner: document.getElementById('loadingSpinner') }; },
            initMap() { this.state.map = L.map('map'); L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(this.state.map); },
            attachEventListeners() {
                this.elements.languageSelector.addEventListener('change', this.handleLanguageChange.bind(this));
                this.state.map.on('click', (e) => this.updateMapAndLocation(e.latlng.lat, e.latlng.lng));
                this.elements.searchBtn.addEventListener('click', this.handleSearch.bind(this));
                this.elements.getRecommendationBtn.addEventListener('click', this.handleGetRecommendation.bind(this));
                this.elements.toggleCitiesBtn.addEventListener('click', this.handleToggleCities.bind(this));
            },
            handleLanguageChange(e) { this.state.currentLanguage = e.target.value; this.updateUI(); this.populateMonthSelector(); },
            async handleSearch() {
                const query = this.elements.locationInput.value.trim(); if (!query) return; this.toggleSpinner(true); this.displayMessage('', 'error'); try { const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${query}, India&format=json&limit=1`); const data = await response.json(); if (data && data.length > 0) { this.updateMapAndLocation(data[0].lat, data[0].lon); } else { const lang = appData.translations[this.state.currentLanguage]; this.displayMessage(lang.noSearchResults, 'error'); this.toggleSpinner(false); } } catch (error) { const lang = appData.translations[this.state.currentLanguage]; this.displayMessage(lang.errorLocation, 'error'); this.toggleSpinner(false); }
            },
            handleToggleCities() { const isHidden = this.elements.cityListContainer.classList.contains('hidden'); const lang = appData.translations[this.state.currentLanguage]; this.elements.cityListContainer.classList.toggle('hidden'); this.elements.toggleCitiesBtn.textContent = isHidden ? lang.hideCities : lang.showCities; if (isHidden && this.elements.cityList.childElementCount === 0) { this.populateCityList(); } },
            async handleGetRecommendation() {
                const locationName = this.elements.selectedLocation.dataset.locationName; const currentMonth = this.elements.currentMonth.value; const selectedCategory = document.querySelector('input[name="cropType"]:checked').value; if (!locationName) return; this.toggleSpinner(true); this.elements.results.classList.add('hidden'); this.displayMessage('', 'error'); try { const locationDetails = await this.fetchLocationData(locationName); const { soil_type, monthly_rainfall } = locationDetails; const { crop, season } = this.recommendCrop(soil_type, currentMonth, selectedCategory); if (crop && appData.cropInfo[crop]) { this.state.recommendedCrop = crop; this.state.recommendedVariety = appData.cropVarieties[crop]?.name || ''; this.renderResults({ crop, season, locationName, soil_type, monthly_rainfall }); } else { const lang = appData.translations[this.state.currentLanguage]; this.displayMessage(lang.noReco, 'error'); } } catch (errorMsg) { this.displayMessage(errorMsg, 'error'); } finally { this.toggleSpinner(false); }
            },
            async updateMapAndLocation(lat, lon) {
                this.toggleSpinner(true); if (this.state.marker) { this.state.map.removeLayer(this.state.marker); } this.state.marker = L.marker([lat, lon]).addTo(this.state.map); this.state.map.setView([lat, lon], 10);
                const lang = appData.translations[this.state.currentLanguage]; this.elements.selectedLocation.textContent = lang.fetchingLocation; this.elements.getRecommendationBtn.disabled = true; this.elements.results.classList.add('hidden'); this.displayMessage('', 'error');
                try {
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`); const data = await response.json(); const locationName = data.address.city || data.address.village || data.address.town || data.address.state || "Unknown Location";
                    this.elements.selectedLocation.textContent = `${lang.selectedLocation} ${locationName}`; this.elements.selectedLocation.dataset.locationName = locationName; this.elements.getRecommendationBtn.disabled = false;
                } catch (error) { this.elements.selectedLocation.textContent = lang.errorLocation; } finally { this.toggleSpinner(false); }
            },
            fetchLocationData(locationName) { return new Promise((resolve, reject) => { setTimeout(() => { const normalizedLocation = locationName.toLowerCase(); const key = Object.keys(appData.locationData).find(k => normalizedLocation.includes(k)); if (key) { resolve(appData.locationData[key]); } else { reject(appData.translations[this.state.currentLanguage].noData); } }, 500); }); },
            _getBestVegetable(vegetableOptions) {
                if (!vegetableOptions || vegetableOptions.length === 0) return null;
                return vegetableOptions.reduce((best, current) => {
                    const bestYield = appData.cropInfo[best]?.yield_kg_per_ha || 0;
                    const currentYield = appData.cropInfo[current]?.yield_kg_per_ha || 0;
                    return currentYield > bestYield ? current : best;
                });
            },
            recommendCrop(soilType, currentMonth, category) {
                const season = appData.monthSeasonMap[currentMonth] || "unknown";
                const seasonData = appData.cropSeasonality[season];
                if (seasonData && seasonData[soilType]) {
                    const availableCrops = seasonData[soilType];
                    if (category === 'vegetable') {
                        const bestVeg = this._getBestVegetable(availableCrops.vegetable);
                        return { crop: bestVeg, season: season };
                    }
                    if (category === 'field_crop' || category === 'fruit') {
                        const crop = availableCrops[category] || null;
                        return { crop: crop, season: season };
                    }
                    if (category === 'all') {
                        const priority = ['field_crop', 'vegetable', 'fruit'];
                        for (const cat of priority) {
                            if (cat === 'vegetable') {
                                const bestVeg = this._getBestVegetable(availableCrops.vegetable);
                                if (bestVeg) return { crop: bestVeg, season: season };
                            } else if (availableCrops[cat]) {
                                return { crop: availableCrops[cat], season: season };
                            }
                        }
                    }
                }
                return { crop: null, season: season };
            },
            updateUI() {
                const lang = appData.translations[this.state.currentLanguage];
                
                this.elements.appTitle.textContent = lang.title;
                this.elements.appInstruction.textContent = lang.instruction;
                this.elements.monthLabel.textContent = lang.selectMonth;
                this.elements.categoryLabel.textContent = lang.category;
                this.elements.allLabel.textContent = lang.all;
                this.elements.cropsLabel.textContent = lang.crops;
                this.elements.vegetablesLabel.textContent = lang.vegetables;
                this.elements.fruitsLabel.textContent = lang.fruits;
                this.elements.searchBtn.textContent = lang.searchBtn;
                this.elements.toggleCitiesBtn.textContent = this.elements.cityListContainer.classList.contains('hidden') ? lang.showCities : lang.hideCities;
                this.elements.getRecommendationBtn.textContent = lang.getRecommendation;
                this.elements.locationInput.placeholder = lang.searchPlaceholder;
                
                if (!this.elements.selectedLocation.dataset.locationName) {
                    this.elements.selectedLocation.textContent = lang.noLocationSelected;
                }
            },
            populateMonthSelector() {
                const selectedMonth = this.elements.currentMonth.value; this.elements.currentMonth.innerHTML = ''; const lang = appData.translations[this.state.currentLanguage];
                lang.months.forEach((month, index) => { const option = document.createElement('option'); option.value = index + 1; option.textContent = month; this.elements.currentMonth.appendChild(option); });
                if (selectedMonth) { this.elements.currentMonth.value = selectedMonth; }
            },
            populateCityList() {
                this.elements.cityList.innerHTML = ''; Object.keys(appData.locationData).sort().forEach(city => { const li = document.createElement('li'); li.textContent = city.charAt(0).toUpperCase() + city.slice(1); li.className = 'cursor-pointer p-1 hover:bg-gray-200 rounded-md'; li.addEventListener('click', () => { this.elements.locationInput.value = li.textContent; this.handleSearch(); this.elements.cityListContainer.classList.add('hidden'); this.elements.toggleCitiesBtn.textContent = appData.translations[this.state.currentLanguage].showCities; }); this.elements.cityList.appendChild(li); });
            },
            renderResults(data) {
                const { crop, season, locationName, soil_type, monthly_rainfall } = data;
                const lang = appData.translations[this.state.currentLanguage];
                const cropDetails = appData.cropInfo[crop];
                const variety = appData.cropVarieties[crop];
                const startMonth = parseInt(this.elements.currentMonth.value);
                
                let seasonalRainfall = 0;
                for (let i = 0; i < cropDetails.duration_months; i++) {
                    const monthIndex = (startMonth - 1 + i) % 12;
                    seasonalRainfall += monthly_rainfall[monthIndex];
                }

                const effectiveRainfall = seasonalRainfall * 0.8;
                const irrigation = Math.max(0, cropDetails.WR - effectiveRainfall).toFixed(2);
                const govtPrice = appData.govtPrices[crop];

                this.elements.results.innerHTML = `
                    <h2 class="text-xl font-bold" style="color:var(--primary-green);">${lang.recoFor} ${locationName}</h2>
                    <p class="text-gray-600"><strong>${lang.soilType}</strong> ${soil_type.charAt(0).toUpperCase() + soil_type.slice(1)}</p>
                    <p class="text-gray-600"><strong>${lang.rainfallThisSeason}</strong> ${seasonalRainfall.toFixed(1)} ${lang.units.mm}</p>
                    <h3 class="text-lg font-bold mt-4" style="color:var(--primary-green);">${lang.recCrop} <span class="text-black">${crop.charAt(0).toUpperCase() + crop.slice(1)}</span></h3>
                    ${variety ? `<div class="bg-green-50 p-3 rounded-lg border border-green-200"><p class="text-gray-800"><strong>${lang.trendyVariety}</strong> ${variety.name}</p><p class="text-sm text-gray-600 mt-1">${variety.description}</p></div>` : ''}
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        <div><p class="text-gray-600"><strong>${lang.bestSeason}</strong></p><p>${season.charAt(0).toUpperCase() + season.slice(1)}</p></div>
                        <div><p class="text-gray-600"><strong>${lang.totalWater}</strong></p><p>${cropDetails.WR} ${lang.units.mm}/season</p></div>
                        <div><p class="text-gray-600"><strong>${lang.effectiveRainfall}</strong></p><p>${effectiveRainfall.toFixed(1)} ${lang.units.mm}</p></div>
                        <div><p class="text-gray-600"><strong>${lang.irrigationNeeded}</strong></p><p>${irrigation} ${lang.units.mm}/season</p></div>
                    </div>
                    <h4 class="text-md font-bold text-gray-800 mt-4">${lang.expectedYield}</h4><p class="text-gray-600">${cropDetails.yield_kg_per_ha.toLocaleString('en-IN')} ${lang.units.kgPerHa}</p>
                    <h4 class="text-md font-bold text-gray-800 mt-4">${lang.totalInvestment}</h4><p class="text-gray-600">₹ ${cropDetails.investment.toLocaleString('en-IN')} ${lang.units.inrPerHa}</p>
                    
                    <!-- Profit Calculator -->
                    <div class="mt-6 pt-4 border-t border-gray-300">
                        <h4 class="text-md font-bold text-gray-800">Profitability Analysis</h4>
                        <div class="flex flex-col sm:flex-row items-center gap-2 mt-2">
                            <label for="marketPrice" class="text-gray-700">${lang.marketPrice}</label>
                            <input type="number" id="marketPrice" class="form-input w-full sm:w-32" placeholder="e.g., 20">
                            <button id="calculateProfitBtn" class="btn btn-primary w-full sm:w-auto">${lang.calculateProfit}</button>
                        </div>
                        <div id="profitResult" class="mt-2 text-lg font-bold text-green-800 h-6"></div>
                        <div id="govtProfitResult" class="mt-3 text-md text-gray-800"></div>
                    </div>

                    <h4 class="text-md font-bold text-gray-800 mt-4">${lang.fertilizer}</h4><ul class="list-disc list-inside text-gray-600 pl-4"><li>Nitrogen (N): ${cropDetails.N} ${lang.units.kgPerHa}</li><li>Phosphorus (P₂O₅): ${cropDetails.P2O5} ${lang.units.kgPerHa}</li><li>Potassium (K₂O): ${cropDetails.K2O} ${lang.units.kgPerHa}</li></ul>
                    <h4 class="text-md font-bold text-gray-800 mt-4">${lang.pesticides}</h4><ul class="list-disc list-inside text-gray-600 pl-4">${cropDetails.pesticides.map(p => `<li>${p.name}: ${p.quantity}</li>`).join('')}</ul>
                `;

                document.getElementById('calculateProfitBtn').addEventListener('click', () => {
                    const price = parseFloat(document.getElementById('marketPrice').value);
                    if (isNaN(price) || price <= 0) return;
                    const profit = (cropDetails.yield_kg_per_ha * price) - cropDetails.investment;
                    const profitResultEl = document.getElementById('profitResult');
                    profitResultEl.textContent = `${lang.potentialProfit} ₹ ${profit.toLocaleString('en-IN')} ${lang.units.inrPerHa}`;
                    profitResultEl.classList.remove('text-red-600');
                    profitResultEl.classList.add('text-green-800');
                    if(profit < 0) {
                        profitResultEl.classList.remove('text-green-800');
                        profitResultEl.classList.add('text-red-600');
                    }
                });

                if (govtPrice) {
                    const govtProfit = (cropDetails.yield_kg_per_ha * (govtPrice / 100)) - cropDetails.investment; // Convert price from quintal to kg
                    const govtProfitEl = document.getElementById('govtProfitResult');
                    const profitColor = govtProfit < 0 ? 'text-red-600' : 'text-green-800';
                    govtProfitEl.innerHTML = `
                        <p class="text-sm"><strong>${lang.govtPriceLabel}</strong> ₹${govtPrice.toLocaleString('en-IN')} / quintal</p>
                        <p class="font-semibold">${lang.profitAtGovtPrice} <span class="${profitColor}">₹ ${govtProfit.toLocaleString('en-IN')} ${lang.units.inrPerHa}</span></p>
                    `;
                }

                this.elements.results.classList.remove('hidden');
                this.elements.results.classList.add('animate-results');
            },
            toggleSpinner(show) { this.elements.loadingSpinner.classList.toggle('hidden', !show); },
            displayMessage(message, type = 'error') { if (type === 'error') { this.elements.error.innerHTML = message; this.elements.error.classList.toggle('hidden', !message); } }
        };

        window.onload = () => AgriSenseApp.init();