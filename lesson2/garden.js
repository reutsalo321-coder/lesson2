// חלק ד - הגינה שלי
let plant;
let log;
let day;

function createPlant(choice) {
    if (choice === 1) {
        return {
            name: "חמניה",
            emoji: "🌻",
            height: 0,
            goal: 100,
            health: 120,
            maxHealth: 120,
            power: 10,
            fertilizer: 2
        };
    }
    if (choice === 2) {
        return {
            name: "עגבנייה",
            emoji: "🍅",
            height: 0,
            goal: 100,
            health: 90,
            maxHealth: 90,
            power: 14,
            fertilizer: 2
        };
    }
    return {
        name: "גזר",
        emoji: "🥕",
        height: 0,
        goal: 100,
        health: 100,
        maxHealth: 100,
        power: 12,
        fertilizer: 2
    };
}

// יצירת פס התקדמות
function progressBar(value, max, color) {
    const percent = Math.round(Math.min(value, max) / max * 100);

    return `<div style="background:#ddd;border-radius:8px;height:16px;width:200px;margin:6px auto">
        <div style="background:${color};width:${percent}%;height:16px;border-radius:8px"></div>
    </div>`;
}

// יצירת כרטיס הצמח
function plantCard(p) {
    return `
        <div style="
            border: 2px solid #555;
            border-radius: 12px;
            padding: 20px;
            width: 220px;
            margin: 20px auto;
            text-align: center;
        ">
            <div style="font-size:45px">${p.emoji}</div>

            <h3>${p.name}</h3>

            ${progressBar(p.height, p.goal, "#299b62")}

            <p>📏 ${p.height} / ${p.goal} ס"מ</p>

            ${progressBar(p.health, p.maxHealth, "#e6a52e")}

            <p>💚 ${p.health} / ${p.maxHealth}</p>
        </div>
    `;
}

function render() {
    const result = getResult();
    let title;
    if (result === "grown") {
        title = "🌻 הצמח גדל! כל הכבוד";
    } else if (result === "wilted") {
        title = "🥀 הצמח נבל";
    } else {
        title = `יום ${day}`;
    }
    let controls;
    if (result !== null) {
        controls = `
            <button onclick="startGame()">🔄 משחק חדש</button>
        `;
    } else {
        controls = `
            <button onclick="nextDay(water)">💧 השקיה</button>
            <button onclick="nextDay(sun)">☀️ שמש</button>
            <button onclick="nextDay(fertilize)">🧪 דשן (${plant.fertilizer})</button>
        `;
    }
    document.body.innerHTML = `
        <div style="text-align:center;font-family:Arial">
            <h2>${title}</h2>
            ${plantCard(plant)}
            <p style="min-height:50px">${log}</p>
            <div>${controls}</div>
        </div>
    `;
}
function startGame() {
    plant = createPlant(Math.floor(Math.random() * 3) + 1);

    log = "הצמח נזרע! בחרי איך לטפל בו";

    day = 1;

    render();
}

startGame();
// ד2 – הטיפולים והבעיות

// הגרלת מספר שלם בין שני מספרים
const roll = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

function water(p) {
    const growth = roll(p.power - 3, p.power + 3);
    const actualGrowth = Math.min(growth, p.goal - p.height);
    p.height = Math.min(p.height + growth, p.goal);
    return `${p.emoji} ${p.name} קיבל השקיה וגדל ב-${actualGrowth} ס"מ`;
}

function sun(p) {
    if (Math.random() < 0.3) {
        return "☁️ הגיע ענן! הצמח לא קיבל שמש ולא גדל";
    }
    const growth = roll(p.power + 5, p.power * 2);
    const actualGrowth = Math.min(growth, p.goal - p.height);
    p.height = Math.min(p.height + growth, p.goal);
    return `☀️ ${p.name} קיבל שמש וגדל ב-${actualGrowth} ס"מ`;
}

function fertilize(p, amount = 30) {
    if (p.fertilizer === 0) {
        return "אין יותר דשן!";
    }
    p.fertilizer--;
    const healing = Math.min(amount, p.maxHealth - p.health);
    p.health += healing;
    return `🧪 ${p.name} קיבל דשן והבריאות עלתה ב-${healing}`;
}


function heatWave(p) {
    const damage = roll(10, 18);
    p.health = Math.max(0, p.health - damage);
    return `🔥 גל חום! ${p.name} איבד ${damage} נקודות בריאות`;
}


function caterpillars(p) {
    const damage = roll(12, 22);
    p.health = Math.max(0, p.health - damage);
    return `🐛 זחלים תקפו! ${p.name} איבד ${damage} נקודות בריאות`;
}

function nextDay(careAction) {
    if (getResult() !== null) {
        return;
    }
    log = careAction(plant);
    if (getResult() === null) {
        const event = Math.random();
        if (event < 0.2) {
            log += "<br>" + rain(plant);
        } else {
            const problem = event < 0.76 ? caterpillars : heatWave;
            log += "<br>" + problem(plant);
        }
    }
    day++;
    render();
}
function getResult() {
    if (plant.height >= plant.goal) {
        return "grown";
    }
    if (plant.health <= 0) {
        return "wilted";
    }
    return null;
}
function rain(p) {
    const healing = Math.min(15, p.maxHealth - p.health);
    p.health += healing;
    return `🌧️ ירד גשם! ${p.name} קיבל ${healing} נקודות בריאות`;
}














