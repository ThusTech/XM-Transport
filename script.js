document.addEventListener('DOMContentLoaded', () => {

    // --- FREIGHT CALCULATION MATRIX SUBSYSTEM ---
    const distanceRange = document.getElementById('distance-range');
    const weightRange = document.getElementById('weight-range');
    const freightType = document.getElementById('freight-type');

    const distanceDisplay = document.getElementById('distance-display');
    const weightDisplay = document.getElementById('weight-display');

    const breakdownBase = document.getElementById('breakdown-base');
    const breakdownDistance = document.getElementById('breakdown-distance');
    const breakdownWeight = document.getElementById('breakdown-weight');
    const breakdownTotal = document.getElementById('breakdown-total');

    // Precision calculation configuration presets
    const COST_CONFIG = {
        baseFee: 150.00,
        perMileRate: 2.50,
        perLbRate: 0.05
    };

    function recalculateFreightRates() {
        const distance = parseInt(distanceRange.value, 10);
        const weight = parseInt(weightRange.value, 10);
        
        // Extract selected active freight configuration asset scalar multiplier
        const selectedOption = freightType.options[freightType.selectedIndex];
        const configMultiplier = parseFloat(selectedOption.getAttribute('data-multiplier') || 1.0);

        // Render dynamic structural label configurations inside UI layout elements
        distanceDisplay.textContent = distance.toLocaleString();
        weightDisplay.textContent = weight.toLocaleString();

        // Algorithmic formula engine execution paths
        const baseCostComputed = COST_CONFIG.baseFee;
        const distanceCostComputed = distance * COST_CONFIG.perMileRate * configMultiplier;
        const weightCostComputed = weight * COST_CONFIG.perLbRate * configMultiplier;
        const netTotalComputed = baseCostComputed + distanceCostComputed + weightCostComputed;

        // Sync updates directly onto UI output element text bounds
        breakdownBase.textContent = `$${baseCostComputed.toFixed(2)}`;
        breakdownDistance.textContent = `$${distanceCostComputed.toFixed(2)}`;
        breakdownWeight.textContent = `$${weightCostComputed.toFixed(2)}`;
        breakdownTotal.textContent = `$${netTotalComputed.toFixed(2)}`;
    }

    // Attach immediate hardware layout update event listeners to controls
    distanceRange.addEventListener('input', recalculateFreightRates);
    weightRange.addEventListener('input', recalculateFreightRates);
    freightType.addEventListener('change', recalculateFreightRates);


    // --- SIMULATED REALTIME FLEET TRACING SUBSYSTEM ---
    const trackingForm = document.getElementById('tracking-form');
    const waybillInput = document.getElementById('waybill-input');
    const trackingOutput = document.getElementById('tracking-output');

    trackingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const trackingId = waybillInput.value.trim().toUpperCase();

        if (!trackingId) return;

        trackingOutput.classList.remove('hidden');
        trackingOutput.style.borderLeftColor = 'var(--color-accent)';
        trackingOutput.innerHTML = `<strong>Querying Control Room Hub...</strong> Pinging transponder for asset code ${trackingId}...`;

        // Simulate high speed telemetry latency lookup window
        setTimeout(() => {
            trackingOutput.style.borderLeftColor = '#4CAF50';
            trackingOutput.innerHTML = `
                <strong>Asset Located:</strong> Active Transit Status<br>
                <small>Consignment ID: ${trackingId}</small><br>
                <strong>Current Sector:</strong> Midpoint En-Route via Highway Corridor Main Hub.<br>
                <strong>ETA Target:</strong> Nominal, Schedule Uncompromised.
            `;
        }, 850);
    });

    // Run baseline initial pass valuation to configure starting dashboard states
    recalculateFreightRates();
});