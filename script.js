let currentCategory = 'length';

// רשימת היחידות המורחבת בהתאם לתמונה שלך
const unitsConfig = {
    length: [
        { value: 'M', text: 'Meter' },
        { value: 'KM', text: 'Kilometer' },
        { value: 'CM', text: 'Centimeter' },
        { value: 'MM', text: 'Millimeter' },
        { value: 'MI', text: 'Mile' },
        { value: 'YD', text: 'Yard' },
        { value: 'FT', text: 'Foot' },
        { value: 'IN', text: 'Inch' }
    ],
    temp: [
        { value: 'C', text: 'Celsius' },
        { value: 'F', text: 'Fahrenheit' },
        { value: 'K', text: 'Kelvin' }
    ],
    weight: [
        { value: 'KG', text: 'Kilogram' },
        { value: 'G', text: 'Gram' },
        { value: 'MG', text: 'Milligram' },
        { value: 'LB', text: 'Pound' },
        { value: 'OZ', text: 'Ounce' }
    ],
    time: [
        { value: 'SEC', text: 'Second' },
        { value: 'MIN', text: 'Minute' },
        { value: 'HR', text: 'Hour' },
        { value: 'DAY', text: 'Day' },
        { value: 'WK', text: 'Week' }
    ]
};

// הפעלת טעינה ראשונית של הרשימות מיד כשהדף עולה
window.onload = function() {
    updateUnitLists('length');
};

function switchTab(event, category) {
    currentCategory = category;
    
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');

    updateUnitLists(category);

    document.getElementById('globalInput').value = '';
    document.getElementById('globalResult').innerHTML = '0';
}

// עדכון תוכן הרשימות הפתוחות לפי הלשונית שנבחרה
function updateUnitLists(category) {
    const fromSelect = document.getElementById('fromUnit');
    const toSelect = document.getElementById('toUnit');
    
    if (!fromSelect || !toSelect) return;

    fromSelect.innerHTML = '';
    toSelect.innerHTML = '';

    unitsConfig[category].forEach(unit => {
        fromSelect.innerHTML += `<option value="${unit.value}">${unit.text}</option>`;
        toSelect.innerHTML += `<option value="${unit.value}">${unit.text}</option>`;
    });

    // בחירה אוטומטית של האלמנטים הראשונים כדי שלא יישאר ריק
    if(fromSelect.options[0]) fromSelect.selectedIndex = 0;
    if(toSelect.options[1]) {
        toSelect.selectedIndex = 1;
    } else if(toSelect.options[0]) {
        toSelect.selectedIndex = 0;
    }
}

// פונקציית החישוב המעודכנת שמחשבת הכל אוטומטית בזמן אמת
function processConversion() {
    const inputVal = document.getElementById('globalInput').value;
    const fromUnit = document.getElementById('fromUnit').value;
    const toUnit = document.getElementById('toUnit').value;

    if (inputVal === '') {
        document.getElementById('globalResult').innerHTML = '0';
        return;
    }

    const number = parseFloat(inputVal);
    if (isNaN(number)) return;

    if (fromUnit === toUnit) {
        document.getElementById('globalResult').innerHTML = number;
        return;
    }

    let result = 0;
    const conversionKey = `${fromUnit}to${toUnit}`;

    // --- לוגיקת המרות אורך ---
    if (currentCategory === 'length') {
        // המרה זמנית למטרים כבסיס
        let meters = number;
        if (fromUnit === 'KM') meters = number * 1000;
        else if (fromUnit === 'CM') meters = number / 100; // שונה מ-10000 ל-100 כדי לתקן את החישוב
        else if (fromUnit === 'MM') meters = number / 1000;
        else if (fromUnit === 'MI') meters = number * 1609.34;
        else if (fromUnit === 'YD') meters = number * 0.9144;
        else if (fromUnit === 'FT') meters = number * 0.3048;
        else if (fromUnit === 'IN') meters = number * 0.0254;

        // ממטרים ליחידת היעד
        if (toUnit === 'M') result = meters;
        else if (toUnit === 'KM') result = meters / 1000;
        else if (toUnit === 'CM') result = meters * 100;
        else if (toUnit === 'MM') result = meters * 1000;
        else if (toUnit === 'MI') result = meters / 1609.34;
        else if (toUnit === 'YD') result = meters / 0.9144;
        else if (toUnit === 'FT') result = meters / 0.3048;
        else if (toUnit === 'IN') result = meters / 0.0254;
    } 
    // --- לוגיקת המרות טמפרטורה ---
    else if (currentCategory === 'temp') {
        if (conversionKey === 'CtoF') result = (number * 9/5) + 32;
        else if (conversionKey === 'FtoC') result = (number - 32) * 5/9;
        else if (conversionKey === 'CtoK') result = number + 273.15;
        else if (conversionKey === 'KtoC') result = number - 273.15;
        else if (conversionKey === 'FtoK') result = ((number - 32) * 5/9) + 273.15;
        else if (conversionKey === 'KtoF') result = ((number - 273.15) * 9/5) + 32;
    }
    // --- לוגיקת המרות משקל ---
    else if (currentCategory === 'weight') {
        let grams = number;
        if (fromUnit === 'KG') grams = number * 1000;
        else if (fromUnit === 'MG') grams = number / 1000;
        else if (fromUnit === 'LB') grams = number * 453.592;
        else if (fromUnit === 'OZ') grams = number * 28.3495;

        if (toUnit === 'G') result = grams;
        else if (toUnit === 'KG') result = grams / 1000;
        else if (toUnit === 'MG') result = grams * 1000;
        else if (toUnit === 'LB') result = grams / 453.592;
        else if (toUnit === 'OZ') result = grams / 28.3495;
    }
    // --- לוגיקת המרות זמן ---
    else if (currentCategory === 'time') {
        let seconds = number;
        if (fromUnit === 'MIN') seconds = number * 60;
        else if (fromUnit === 'HR') seconds = number * 3600;
        else if (fromUnit === 'DAY') seconds = number * 86400;
        else if (fromUnit === 'WK') seconds = number * 604800;

        if (toUnit === 'SEC') result = seconds;
        else if (toUnit === 'MIN') result = seconds / 60;
        else if (toUnit === 'HR') result = seconds / 3600;
        else if (toUnit === 'DAY') result = seconds / 86400;
        else if (toUnit === 'WK') result = seconds / 604800;
    }

    const finalResult = result.toFixed(4);
    document.getElementById('globalResult').innerHTML = finalResult;
  if (typeof window.saveConversionToFirebase === "function") {
        window.saveConversionToFirebase(fromUnit, toUnit, number, finalResult);
    }
    // הוספה שקטה להיסטוריה הצידית בכל שינוי
    addToHistory(`${number} ${fromUnit} = ${finalResult} ${toUnit}`, currentCategory.toUpperCase());
}

// --- פונקציות ההיסטוריה שלך ---
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.style.width = (sidebar.style.width === "300px") ? "0" : "300px";
}

function addToHistory(value, type) {
    const list = document.getElementById("historyList");
    if (!list) return;
    const emptyMsg = document.querySelector(".empty-msg");
    if (emptyMsg) emptyMsg.remove();

    const li = document.createElement("li");
    li.innerHTML = `<strong>${type}:</strong> ${value}`;
    list.prepend(li);
}

function clearHistory() {
    document.getElementById("historyList").innerHTML = '<li class="empty-msg">No conversions yet...</li>';
}

// פונקציה שמסירה את דף הפתיחה ומציגה את המחשבון
function showConvert() {
    document.getElementById('landingPage').style.display = 'none';
    document.getElementById('convertPage').style.display = 'flex'; // כאן תוקנה הכפילות של style.style!
    updateUnitLists(currentCategory); 
}

// פונקציה שמחזירה לדף הפתיחה
function showLanding() {
    document.getElementById('convertPage').style.display = 'none';
    document.getElementById('landingPage').style.display = 'flex';
    
    // סגירת הסיידבר ליתר ביטחון
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.style.width = "0";
}
function goToConvert() {
            // נסיונות לפי שמות נפוצים כדי שלא תצטרכי לנחש איך שמרת את הקובץ השני
            fetch('convert.html').then(response => {
                if (response.ok) window.location.href = 'convert.html';
                else window.location.href = 'convert.html'; // ברירת מחדל
            }).catch(() => {
                // אם זה נכשל, זה כנראה בגלל הרצה מקומית, אז פשוט נעבור לשם הסטנדרטי:
                window.location.href = 'convert.html';
            });
        }
    {
        input:100;
        from
    }