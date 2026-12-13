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
    document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
        ${plantCard(plant)}
    </div>`;
}

function startGame() {
    plant = createPlant(Math.floor(Math.random() * 3) + 1);

    log = "הצמח נזרע! בחרי איך לטפל בו";

    day = 1;

    render();
}

startGame();