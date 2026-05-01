// Initial Data
let appliances = [
    { id: 1, name: 'Air Conditioner (1.0 HP)', watts: 950, qty: 1, hrs: 4 },
    { id: 2, name: 'Stand Fan', watts: 50, qty: 1, hrs: 4 }
];

function calculate() {
    let totalWh = 0;
    let peakW = 0;

    appliances.forEach(app => {
        totalWh += (app.watts * app.qty * app.hrs);
        peakW += (app.watts * app.qty);
    });

    const dailyKwh = totalWh / 1000;
    const safety = 1.25; // 25% Safety Factor
    const sunHrs = 4.5;

    // Update UI
    document.getElementById('total-kwh').innerHTML = `${dailyKwh.toFixed(2)} <span>KWH / DAY</span>`;
    document.getElementById('peak-load').innerText = `${peakW}W`;
    document.getElementById('monthly-kwh').innerText = `${(dailyKwh * 30).toFixed(0)} kWh`;
    document.getElementById('inv-size').innerText = `${((peakW / 1000) * safety).toFixed(1)} kW`;
    document.getElementById('pv-array').innerText = `${((totalWh * safety) / sunHrs).toFixed(0)} Wp`;

    renderList();
}

function renderList() {
    const list = document.getElementById('audit-list');
    list.innerHTML = '';
    
    appliances.forEach(app => {
        const row = document.createElement('div');
        row.className = 'audit-row';
        row.innerHTML = `
            <div><b>${app.name}</b></div>
            <div>Watts: ${app.watts}</div>
            <div>Qty: ${app.qty}</div>
            <div>Hrs: ${app.hrs}</div>
            <div class="total-val">${((app.watts * app.qty * app.hrs)/1000).toFixed(2)} kWh</div>
        `;
        list.appendChild(row);
    });
}

// Start
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    calculate();
});