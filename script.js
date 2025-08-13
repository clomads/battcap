// LiPo Cell Capacity Calculator
// Based on typical energy density values and volume calculations

class LipoCapacityCalculator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.setupValidation();
    }

    initializeElements() {
        this.lengthInput = document.getElementById('length');
        this.widthInput = document.getElementById('width');
        this.thicknessInput = document.getElementById('thickness');
        this.chemistrySelect = document.getElementById('chemistry');
        this.calculateBtn = document.getElementById('calculate');
        this.resultsSection = document.getElementById('results');
        
        // Result elements
        this.volumeElement = document.getElementById('volume');
        this.maxCapacityElement = document.getElementById('maxCapacity');
        this.typicalCapacityElement = document.getElementById('typicalCapacity');
        this.energyElement = document.getElementById('energy');
        this.rangeFillElement = document.getElementById('rangeFill');
        this.rangeTextElement = document.getElementById('rangeText');
    }

    bindEvents() {
        this.calculateBtn.addEventListener('click', () => this.calculateCapacity());
        
        // Allow Enter key to trigger calculation
        [this.lengthInput, this.widthInput, this.thicknessInput].forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.calculateCapacity();
                }
            });
        });

        // Real-time validation
        [this.lengthInput, this.widthInput, this.thicknessInput].forEach(input => {
            input.addEventListener('input', () => this.validateInputs());
        });
    }

    setupValidation() {
        this.validateInputs();
    }

    validateInputs() {
        const length = parseFloat(this.lengthInput.value);
        const width = parseFloat(this.widthInput.value);
        const thickness = parseFloat(this.thicknessInput.value);
        
        const isValid = !isNaN(length) && !isNaN(width) && !isNaN(thickness) &&
                       length > 0 && width > 0 && thickness > 0;
        
        this.calculateBtn.disabled = !isValid;
        this.calculateBtn.style.opacity = isValid ? '1' : '0.6';
        
        return isValid;
    }

    calculateCapacity() {
        if (!this.validateInputs()) {
            return;
        }

        const length = parseFloat(this.lengthInput.value);
        const width = parseFloat(this.widthInput.value);
        const thickness = parseFloat(this.thicknessInput.value);
        const chemistry = this.chemistrySelect.value;

        // Calculate volume in mm³
        const volume = length * width * thickness;
        
        // Get chemistry-specific parameters
        const chemistryParams = this.getChemistryParams(chemistry);
        
        // Calculate capacity estimates
        const maxCapacity = this.calculateMaxCapacity(volume, chemistryParams);
        const typicalCapacity = this.calculateTypicalCapacity(volume, chemistryParams);
        const energy = (typicalCapacity / 1000) * chemistryParams.voltage; // Convert to Wh
        
        // Display results
        this.displayResults(volume, maxCapacity, typicalCapacity, energy, chemistryParams);
        
        // Show results section
        this.resultsSection.style.display = 'block';
        
        // Scroll to results
        this.resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    getChemistryParams(chemistry) {
        const params = {
            lipo: {
                name: 'LiPo',
                voltage: 3.7,
                // Size-dependent energy density for pouch cells (Wh/L)
                // Small cells: < 0.05L, Medium: 0.05-0.5L, Large: > 0.5L
                small: {
                    maxEnergyDensity: 50,    // Wh/L (high-end small pouch)
                    typicalEnergyDensity: 30, // Wh/L (standard small pouch)
                    minEnergyDensity: 20      // Wh/L (basic small pouch)
                },
                medium: {
                    maxEnergyDensity: 200,   // Wh/L (high-end medium pouch)
                    typicalEnergyDensity: 150, // Wh/L (standard medium pouch)
                    minEnergyDensity: 100     // Wh/L (basic medium pouch)
                },
                large: {
                    maxEnergyDensity: 300,   // Wh/L (high-end large pouch)
                    typicalEnergyDensity: 250, // Wh/L (standard large pouch)
                    minEnergyDensity: 180     // Wh/L (basic large pouch)
                }
            },
            'lithium-ion': {
                name: 'Lithium-Ion',
                voltage: 3.6,
                small: {
                    maxEnergyDensity: 45,    // Wh/L
                    typicalEnergyDensity: 25, // Wh/L
                    minEnergyDensity: 15      // Wh/L
                },
                medium: {
                    maxEnergyDensity: 180,   // Wh/L
                    typicalEnergyDensity: 130, // Wh/L
                    minEnergyDensity: 90      // Wh/L
                },
                large: {
                    maxEnergyDensity: 270,   // Wh/L
                    typicalEnergyDensity: 220, // Wh/L
                    minEnergyDensity: 160     // Wh/L
                }
            },
            lifepo4: {
                name: 'LiFePO4',
                voltage: 3.2,
                small: {
                    maxEnergyDensity: 35,    // Wh/L
                    typicalEnergyDensity: 20, // Wh/L
                    minEnergyDensity: 12      // Wh/L
                },
                medium: {
                    maxEnergyDensity: 140,   // Wh/L
                    typicalEnergyDensity: 100, // Wh/L
                    minEnergyDensity: 70      // Wh/L
                },
                large: {
                    maxEnergyDensity: 210,   // Wh/L
                    typicalEnergyDensity: 170, // Wh/L
                    minEnergyDensity: 130     // Wh/L
                }
            }
        };
        
        return params[chemistry] || params.lipo;
    }

    calculateMaxCapacity(volume, params) {
        // Convert volume from mm³ to liters and calculate energy in Wh
        const volumeInLiters = volume / 1000000; // 1,000,000 mm³ = 1 L
        const sizeCategory = this.getSizeCategory(volumeInLiters);
        const energyWh = volumeInLiters * params[sizeCategory].maxEnergyDensity;
        // Convert energy to mAh: mAh = Wh * 1000 / voltage
        return Math.round((energyWh * 1000) / params.voltage);
    }

    calculateTypicalCapacity(volume, params) {
        // Convert volume from mm³ to liters and calculate energy in Wh
        const volumeInLiters = volume / 1000000; // 1,000,000 mm³ = 1 L
        const sizeCategory = this.getSizeCategory(volumeInLiters);
        const energyWh = volumeInLiters * params[sizeCategory].typicalEnergyDensity;
        // Convert energy to mAh: mAh = Wh * 1000 / voltage
        return Math.round((energyWh * 1000) / params.voltage);
    }

    getSizeCategory(volumeInLiters) {
        if (volumeInLiters < 0.05) return 'small';
        if (volumeInLiters < 0.5) return 'medium';
        return 'large';
    }

    displayResults(volume, maxCapacity, typicalCapacity, energy, chemistryParams) {
        // Format numbers with appropriate precision
        const formatNumber = (num) => {
            if (num >= 1000) {
                return (num / 1000).toFixed(1) + 'k';
            }
            return num.toLocaleString();
        };

        // Update result values
        this.volumeElement.textContent = formatNumber(Math.round(volume));
        this.maxCapacityElement.textContent = formatNumber(maxCapacity);
        this.typicalCapacityElement.textContent = formatNumber(typicalCapacity);
        this.energyElement.textContent = energy.toFixed(2);
        
                // Add volume in liters for reference
        const volumeInLiters = volume / 1000000;
        const sizeCategory = this.getSizeCategory(volumeInLiters);
        this.volumeElement.textContent = `${formatNumber(Math.round(volume))} (${volumeInLiters.toFixed(3)} L) - ${sizeCategory} cell`;
        
        // Calculate minimum capacity using the same method
        const minEnergyWh = volumeInLiters * chemistryParams[sizeCategory].minEnergyDensity;
        const minCapacity = Math.round((minEnergyWh * 1000) / chemistryParams.voltage);
        
        const capacityRange = maxCapacity - minCapacity;
        const typicalPosition = ((typicalCapacity - minCapacity) / capacityRange) * 100;
        
        this.rangeFillElement.style.width = `${typicalPosition}%`;
        this.rangeTextElement.textContent = `${formatNumber(minCapacity)} - ${formatNumber(maxCapacity)} mAh`;

        // Add feedback form
        this.addFeedbackForm(volume, sizeCategory, chemistryParams.name, typicalCapacity);
        
        // Add some visual feedback
        this.addResultAnimation();
    }

    addFeedbackForm(volume, sizeCategory, chemistryName, estimatedCapacity) {
        // Remove existing feedback form if present
        const existingForm = document.getElementById('feedback-form');
        if (existingForm) {
            existingForm.remove();
        }

        const resultsSection = document.getElementById('results');
        const feedbackDiv = document.createElement('div');
        feedbackDiv.className = 'feedback-section';
        feedbackDiv.innerHTML = `
            <h3>Help Improve Accuracy</h3>
            <p>If you know the actual capacity of this cell, please share it to help improve our calculations!</p>
            <form id="feedback-form">
                <div class="feedback-inputs">
                    <div class="input-group">
                        <label for="soldCapacity">Sold/Advertised Capacity (mAh)</label>
                        <input type="number" id="soldCapacity" placeholder="e.g., 100" min="1">
                    </div>
                    <div class="input-group">
                        <label for="actualCapacity">Actual Tested Capacity (mAh)</label>
                        <input type="number" id="actualCapacity" placeholder="e.g., 95" min="1">
                    </div>
                </div>
                <div class="feedback-buttons">
                    <button type="submit" class="feedback-btn">💾 Save Locally</button>
                    <button type="button" id="submit-to-community" class="community-btn" disabled>🌐 Submit to Community</button>
                </div>
            </form>
            <div class="feedback-stats" id="feedback-stats"></div>
        `;
        
        resultsSection.appendChild(feedbackDiv);
        
        // Add event listener for form submission
        document.getElementById('feedback-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFeedback(volume, sizeCategory, chemistryName, estimatedCapacity);
        });
        
        // Add event listener for community submission
        document.getElementById('submit-to-community').addEventListener('click', () => {
            this.submitToCommunity(volume, sizeCategory, chemistryName, estimatedCapacity);
        });
        
        // Enable community button when both inputs have values
        ['soldCapacity', 'actualCapacity'].forEach(id => {
            document.getElementById(id).addEventListener('input', () => {
                const sold = document.getElementById('soldCapacity').value;
                const actual = document.getElementById('actualCapacity').value;
                document.getElementById('submit-to-community').disabled = !(sold && actual);
            });
        });
        
        // Show existing feedback stats
        this.showFeedbackStats(sizeCategory, chemistryName);
    }

    handleFeedback(volume, sizeCategory, chemistryName, estimatedCapacity) {
        const soldCapacity = parseInt(document.getElementById('soldCapacity').value);
        const actualCapacity = parseInt(document.getElementById('actualCapacity').value);
        
        if (!soldCapacity || !actualCapacity) {
            alert('Please fill in both capacity values');
            return;
        }

        // Calculate actual energy density
        const volumeInLiters = volume / 1000000;
        const actualEnergyWh = (actualCapacity / 1000) * this.getChemistryVoltage(chemistryName);
        const actualEnergyDensity = actualEnergyWh / volumeInLiters;

        // Store feedback in localStorage
        this.storeFeedback(sizeCategory, chemistryName, {
            volume: volume,
            soldCapacity: soldCapacity,
            actualCapacity: actualCapacity,
            estimatedCapacity: estimatedCapacity,
            actualEnergyDensity: actualEnergyDensity,
            timestamp: Date.now()
        });

        // Update the energy density values based on feedback
        this.updateEnergyDensityFromFeedback(sizeCategory, chemistryName, actualEnergyDensity);

        // Show updated stats
        this.showFeedbackStats(sizeCategory, chemistryName);
        
        // Clear form
        document.getElementById('soldCapacity').value = '';
        document.getElementById('actualCapacity').value = '';
        
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.textContent = 'Thank you! Your feedback has been recorded and will improve future calculations.';
        document.getElementById('feedback-form').appendChild(successMsg);
        
        setTimeout(() => successMsg.remove(), 5000);
    }

    storeFeedback(sizeCategory, chemistryName, feedback) {
        const key = `battcap_feedback_${chemistryName}_${sizeCategory}`;
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
        existing.push(feedback);
        
        // Keep only last 50 feedback entries per category
        if (existing.length > 50) {
            existing.splice(0, existing.length - 50);
        }
        
        localStorage.setItem(key, JSON.stringify(existing));
    }

    updateEnergyDensityFromFeedback(sizeCategory, chemistryName, actualEnergyDensity) {
        const key = `battcap_feedback_${chemistryName}_${sizeCategory}`;
        const feedback = JSON.parse(localStorage.getItem(key) || '[]');
        
        if (feedback.length < 3) return; // Need at least 3 data points
        
        // Calculate average energy density from feedback
        const avgEnergyDensity = feedback.reduce((sum, f) => sum + f.actualEnergyDensity, 0) / feedback.length;
        
        // Update the chemistry parameters (this will persist for the session)
        const chemistryParams = this.getChemistryParams(chemistryName);
        if (chemistryParams[sizeCategory]) {
            // Adjust typical energy density based on feedback
            const adjustment = (avgEnergyDensity - chemistryParams[sizeCategory].typicalEnergyDensity) * 0.1; // 10% adjustment
            chemistryParams[sizeCategory].typicalEnergyDensity += adjustment;
            
            // Also adjust min/max accordingly
            chemistryParams[sizeCategory].minEnergyDensity = chemistryParams[sizeCategory].typicalEnergyDensity * 0.7;
            chemistryParams[sizeCategory].maxEnergyDensity = chemistryParams[sizeCategory].typicalEnergyDensity * 1.5;
        }
    }

    showFeedbackStats(sizeCategory, chemistryName) {
        const key = `battcap_feedback_${chemistryName}_${sizeCategory}`;
        const feedback = JSON.parse(localStorage.getItem(key) || '[]');
        
        if (feedback.length === 0) return;
        
        const statsDiv = document.getElementById('feedback-stats');
        const avgActual = feedback.reduce((sum, f) => sum + f.actualCapacity, 0) / feedback.length;
        const avgSold = feedback.reduce((sum, f) => sum + f.soldCapacity, 0) / feedback.length;
        const accuracy = feedback.reduce((sum, f) => sum + Math.abs(f.actualCapacity - f.estimatedCapacity), 0) / feedback.length;
        
        statsDiv.innerHTML = `
            <h4>Community Data (${feedback.length} reports)</h4>
            <div class="stats-grid">
                <div class="stat-item">
                    <span class="stat-label">Avg Actual:</span>
                    <span class="stat-value">${Math.round(avgActual)} mAh</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Avg Sold:</span>
                    <span class="stat-value">${Math.round(avgSold)} mAh</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Est. Accuracy:</span>
                    <span class="stat-value">±${Math.round(accuracy)} mAh</span>
                </div>
            </div>
        `;
    }

    getChemistryVoltage(chemistryName) {
        const params = this.getChemistryParams(chemistryName);
        return params.voltage;
    }

    submitToCommunity(volume, sizeCategory, chemistryName, estimatedCapacity) {
        const soldCapacity = document.getElementById('soldCapacity').value;
        const actualCapacity = document.getElementById('actualCapacity').value;
        
        if (!soldCapacity || !actualCapacity) {
            alert('Please fill in both capacity values first');
            return;
        }

        // Get the original dimensions from the input fields
        const length = parseFloat(document.getElementById('length').value);
        const width = parseFloat(document.getElementById('width').value);
        const thickness = parseFloat(document.getElementById('thickness').value);

        // Calculate actual energy density
        const volumeInLiters = volume / 1000000;
        const actualEnergyWh = (actualCapacity / 1000) * this.getChemistryVoltage(chemistryName);
        const actualEnergyDensity = actualEnergyWh / volumeInLiters;

        // Create GitHub issue template
        const issueTitle = encodeURIComponent(`Capacity Feedback: ${chemistryName} ${sizeCategory} cell`);
        const issueBody = encodeURIComponent(this.createGitHubIssueTemplate({
            length,
            width,
            thickness,
            volume,
            volumeInLiters,
            sizeCategory,
            chemistryName,
            soldCapacity,
            actualCapacity,
            estimatedCapacity,
            actualEnergyDensity
        }));

        // Open GitHub issue in new tab
        const githubUrl = `https://github.com/clomads/battcap/issues/new?title=${issueTitle}&body=${issueBody}&labels=capacity-feedback,data-quality`;
        window.open(githubUrl, '_blank');

        // Show success message
        this.showCommunitySubmissionMessage();
    }

    createGitHubIssueTemplate(data) {
        return `## 🔋 LiPo Cell Capacity Feedback

Thank you for helping improve the accuracy of our capacity calculator!

### 📏 Cell Specifications
- **Dimensions:** ${data.length}mm × ${data.width}mm × ${data.thickness}mm
- **Volume:** ${data.volume.toLocaleString()} mm³ (${data.volumeInLiters.toFixed(3)} L)
- **Chemistry:** ${data.chemistryName}
- **Size Category:** ${data.sizeCategory}

### 📊 Capacity Data
- **Sold/Advertised Capacity:** ${data.soldCapacity} mAh
- **Actual Tested Capacity:** ${data.actualCapacity} mAh
- **Calculator Estimate:** ${data.estimatedCapacity} mAh
- **Calculated Energy Density:** ${data.actualEnergyDensity.toFixed(1)} Wh/L

### 📈 Analysis
- **Accuracy:** ${Math.abs(data.actualCapacity - data.estimatedCapacity)} mAh difference
- **Energy Density Range:** This data will help improve our ${data.sizeCategory} ${data.chemistryName} calculations

### 🔍 Raw Data (for processing)
\`\`\`json
{
  "length": ${data.length},
  "width": ${data.width},
  "thickness": ${data.thickness},
  "volume": ${data.volume},
  "volumeInLiters": ${data.volumeInLiters},
  "sizeCategory": "${data.sizeCategory}",
  "chemistry": "${data.chemistryName}",
  "soldCapacity": ${data.soldCapacity},
  "actualCapacity": ${data.actualCapacity},
  "estimatedCapacity": ${data.estimatedCapacity},
  "actualEnergyDensity": ${data.actualEnergyDensity},
  "timestamp": "${new Date().toISOString()}"
}
\`\`\`

---
*This issue was automatically generated by the BattCap calculator. Please review the data and add any additional context or corrections.*`;
    }

    showCommunitySubmissionMessage() {
        const message = document.createElement('div');
        message.className = 'community-message';
        message.innerHTML = `
            <div class="message-content">
                <h4>🌐 Community Submission</h4>
                <p>A new GitHub issue has been opened with your data. Please:</p>
                <ol>
                    <li>Review the pre-filled issue in the new tab</li>
                    <li>Add any additional context or corrections</li>
                    <li>Submit the issue to GitHub</li>
                    <li>Community members will review and validate your data</li>
                </ol>
                <p><strong>Note:</strong> Your data is also saved locally for immediate improvements to your calculator.</p>
            </div>
        `;
        
        const feedbackForm = document.getElementById('feedback-form');
        feedbackForm.appendChild(message);
        
        // Remove message after 10 seconds
        setTimeout(() => {
            if (message.parentNode) {
                message.remove();
            }
        }, 10000);
    }

    // Export all feedback data for analysis
    exportFeedbackData() {
        const allData = {};
        const chemistries = ['lipo', 'lithium-ion', 'lifepo4'];
        const sizes = ['small', 'medium', 'large'];
        
        chemistries.forEach(chem => {
            allData[chem] = {};
            sizes.forEach(size => {
                const key = `battcap_feedback_${chem}_${size}`;
                const feedback = JSON.parse(localStorage.getItem(key) || '[]');
                if (feedback.length > 0) {
                    allData[chem][size] = feedback;
                }
            });
        });
        
        const dataStr = JSON.stringify(allData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `battcap_feedback_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
    }

    // Clear all feedback data
    clearFeedbackData() {
        if (confirm('Are you sure you want to clear all feedback data? This cannot be undone.')) {
            const keys = Object.keys(localStorage).filter(key => key.startsWith('battcap_feedback_'));
            keys.forEach(key => localStorage.removeItem(key));
            alert('All feedback data has been cleared.');
            location.reload(); // Refresh to show updated state
        }
    }

    addResultAnimation() {
        // Animate the result cards
        const resultCards = document.querySelectorAll('.result-card');
        resultCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });

        // Animate the range bar
        setTimeout(() => {
            this.rangeFillElement.style.transition = 'width 1s ease';
        }, 500);
    }

    // Utility method to estimate capacity from common cell sizes
    estimateFromCommonSizes() {
        const commonSizes = {
            '18650': { length: 65, width: 18, thickness: 18, typicalCapacity: 2500 },
            '21700': { length: 70, width: 21, thickness: 21, typicalCapacity: 4000 },
            '26650': { length: 65, width: 26, thickness: 26, typicalCapacity: 5000 },
            '14500': { length: 50, width: 14, thickness: 14, typicalCapacity: 800 },
            'AA': { length: 50, width: 14, thickness: 14, typicalCapacity: 2000 },
            'AAA': { length: 44, width: 10, thickness: 10, typicalCapacity: 1000 }
        };

        return commonSizes;
    }
}

// Initialize the calculator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const calculator = new LipoCapacityCalculator();
    
    // Add event listeners for data management buttons
    document.getElementById('export-data').addEventListener('click', () => {
        calculator.exportFeedbackData();
    });
    
    document.getElementById('clear-data').addEventListener('click', () => {
        calculator.clearFeedbackData();
    });
    
    // Add some helpful placeholder examples
    const examples = [
        { name: '18650 Cell', length: 65, width: 18, thickness: 18 },
        { name: '21700 Cell', length: 70, width: 21, thickness: 21 },
        { name: 'Custom Cell', length: '', width: '', thickness: '' }
    ];

    // Add example buttons (optional enhancement)
    const addExampleButtons = () => {
        const inputSection = document.querySelector('.input-section');
        const exampleDiv = document.createElement('div');
        exampleDiv.className = 'examples';
        exampleDiv.innerHTML = `
            <h3>Quick Examples</h3>
            <div class="example-buttons">
                <button class="example-btn" data-length="65" data-width="18" data-thickness="18">18650 Cell</button>
                <button class="example-btn" data-length="70" data-width="21" data-thickness="21">21700 Cell</button>
            </div>
        `;
        
        inputSection.appendChild(exampleDiv);
        
        // Add event listeners for example buttons
        document.querySelectorAll('.example-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const length = btn.dataset.length;
                const width = btn.dataset.width;
                const thickness = btn.dataset.thickness;
                
                calculator.lengthInput.value = length;
                calculator.widthInput.value = width;
                calculator.thicknessInput.value = thickness;
                
                calculator.validateInputs();
                calculator.calculateCapacity();
            });
        });
    };

    // Uncomment the line below to add example buttons
    // addExampleButtons();
});

// Add some additional utility functions
window.LipoUtils = {
    // Convert between different units
    convertUnits: {
        mmToInch: (mm) => mm / 25.4,
        inchToMm: (inch) => inch * 25.4,
        mAhToWh: (mAh, voltage) => (mAh / 1000) * voltage,
        whToMah: (wh, voltage) => (wh / voltage) * 1000
    },
    
    // Estimate cell age based on capacity
    estimateCellAge: (currentCapacity, originalCapacity) => {
        const capacityRetention = currentCapacity / originalCapacity;
        if (capacityRetention > 0.8) return 'Excellent';
        if (capacityRetention > 0.6) return 'Good';
        if (capacityRetention > 0.4) return 'Fair';
        return 'Poor - Consider replacement';
    }
};
