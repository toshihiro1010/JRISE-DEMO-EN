// Client list and detail view functions
function showClientDetail(clientId) {
    // Switch to client analysis view
    const businessView = document.querySelector('.content:not(.client-analysis-view)');
    const clientView = document.querySelector('.client-analysis-view');
    
    if (businessView && clientView) {
        businessView.style.display = 'none';
        clientView.style.display = 'block';
        
        // Update menu active state
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => item.classList.remove('active'));
        
        const menuGroups = document.querySelectorAll('.menu-group');
        menuGroups.forEach(group => group.classList.remove('active'));
        
        const clientMenuGroup = document.querySelector('.menu-group[data-view="client-analysis"]');
        if (clientMenuGroup) {
            clientMenuGroup.classList.add('active');
            // Also expand the menu if it's not already expanded
            clientMenuGroup.classList.add('expanded');
        }
    }
}

function toggleClientMenu() {
    const menuGroup = document.querySelector('.menu-group[data-view="client-analysis"]');
    if (menuGroup) {
        menuGroup.classList.toggle('expanded');
    }
}

function toggleProjectMenu() {
    const menuGroup = document.querySelector('.menu-group[data-view="project-analysis"]');
    if (menuGroup) {
        menuGroup.classList.toggle('expanded');
    }
}

// Initialize after page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, starting initialization...');
    
    // Initialize dashboard
    try {
        initializeDashboard();
    } catch (e) {
        console.warn('Dashboard init skipped or failed:', e);
    }

    // Menu group toggle events
    const menuGroupHeaders = document.querySelectorAll('.menu-group-header');
    menuGroupHeaders.forEach(header => {
        header.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const menuGroup = this.closest('.menu-group');
            const viewType = menuGroup.getAttribute('data-view');
            
            // Update active state
            const menuItems = document.querySelectorAll('.menu-item');
            menuItems.forEach(item => item.classList.remove('active'));
            const menuGroups = document.querySelectorAll('.menu-group');
            menuGroups.forEach(group => group.classList.remove('active'));
            
            menuGroup.classList.add('active');
            
            if (viewType === 'client-analysis') {
                toggleClientMenu();
            } else if (viewType === 'project-analysis') {
                toggleProjectMenu();
            }
        });
    });

    // Menu item click events
    const menuItems = document.querySelectorAll('.menu-item');
    console.log('Found menu items:', menuItems.length);
    
    menuItems.forEach((item, index) => {
        console.log(`Menu item ${index}:`, item.textContent.trim());
        item.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Menu item clicked:', this.textContent.trim());
            
            // Skip if this is a menu group (handled separately)
            if (this.classList.contains('menu-group')) {
                return;
            }
            
            // Remove all active states
            menuItems.forEach(i => i.classList.remove('active'));
            const menuGroups = document.querySelectorAll('.menu-group');
            menuGroups.forEach(group => group.classList.remove('active'));
            // Add current active state
            this.classList.add('active');
            
            // Switch view
            const viewType = this.getAttribute('data-view');
            console.log('Switching to view:', viewType);
            
            // Handle different view types
            const dashboardView = document.querySelector('.dashboard-view');
            const staffReportView = document.querySelector('.staff-report-view');
            const clientView = document.querySelector('.client-analysis-view');
            
            if (viewType === 'homepage') {
                if (dashboardView && clientView && staffReportView) {
                    dashboardView.style.display = 'block';
                    staffReportView.style.display = 'none';
                    clientView.style.display = 'none';
                    console.log('Switched to dashboard view');
                }
            } else if (viewType === 'business-analysis') {
                if (dashboardView && clientView && staffReportView) {
                    dashboardView.style.display = 'none';
                    staffReportView.style.display = 'block';
                    clientView.style.display = 'none';
                    console.log('Switched to staff report view');
                }
            } else if (viewType === 'system-setting') {
                // Switch to system setting view (show business view for now)
                if (dashboardView && clientView && staffReportView) {
                    dashboardView.style.display = 'block';
                    staffReportView.style.display = 'none';
                    clientView.style.display = 'none';
                    console.log('Switched to system setting view');
                }
            }
        });
    });
    
    console.log('Event listeners initialization completed');
});

// AI Agent dialog functions
function openAIChat() {
    const modal = document.getElementById('aiChatModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeAIChat() {
    const modal = document.getElementById('aiChatModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore background scrolling
}

function handleAIChatInput(event) {
    if (event.key === 'Enter') {
        sendAIMessage();
    }
}

function sendAIMessage() {
    const input = document.getElementById('aiChatInput');
    const message = input.value.trim();
    
    if (message) {
        addUserMessage(message);
        input.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            generateAIResponse(message);
        }, 1000);
    }
}

function sendQuickQuestion(question) {
    addUserMessage(question);
    
    // Simulate AI response
    setTimeout(() => {
        generateAIResponse(question);
    }, 1000);
}

function addUserMessage(message) {
    const messagesContainer = document.getElementById('aiChatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'ai-message user-message';
    
    const currentTime = new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    messageDiv.innerHTML = `
        <div class="ai-message-avatar">
            <i class="fas fa-user" style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #667eea; color: white; border-radius: 50%;"></i>
        </div>
        <div class="ai-message-content">
            <p>${message}</p>
            <span class="ai-message-time">${currentTime}</span>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

function generateAIResponse(userMessage) {
    const messagesContainer = document.getElementById('aiChatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'ai-message';
    
    const currentTime = new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    // Generate response based on user message
    let response = getAIResponse(userMessage);
    
    // Create message container first, but content is empty
    messageDiv.innerHTML = `
        <div class="ai-message-avatar">
            <img src="aiagent.png" alt="AI Agent" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
        </div>
        <div class="ai-message-content">
            <p id="typing-text"></p>
            <div id="action-buttons" style="display: none; margin-top: 1rem;">
                <button class="ai-action-btn confirm-btn" onclick="executeTaskNotification()">
                    <i class="fas fa-check"></i>
                    実行する
                </button>
                <button class="ai-action-btn cancel-btn" onclick="cancelTaskNotification()">
                    <i class="fas fa-times"></i>
                    キャンセル
                </button>
            </div>
            <span class="ai-message-time">${currentTime}</span>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
    
    // Check if it's a task notification type
    if (response === 'TASK_NOTIFICATION') {
        const textElement = messageDiv.querySelector('#typing-text');
        const buttonsElement = messageDiv.querySelector('#action-buttons');
        
        // Display text first
        typeWriterEffect('Understood. Should I summarize this conversation and reference materials to send a task notification to Tanaka Taro?', textElement);
        
        // Show buttons after text display is complete
        setTimeout(() => {
            buttonsElement.style.display = 'flex';
        }, 3000); // Wait for text display to complete
    } else {
        // Start typewriter effect
        typeWriterEffect(response, messageDiv.querySelector('#typing-text'));
    }
}

function typeWriterEffect(text, element) {
    let index = 0;
    const speed = 50; // Delay time for each character (milliseconds)
    
    // Add typewriter cursor class
    element.classList.add('typing');
    
    function type() {
        if (index < text.length) {
            // Handle line breaks
            if (text[index] === '\n') {
                element.innerHTML += '<br>';
            } else {
                element.innerHTML += text[index];
            }
            index++;
            setTimeout(type, speed);
        } else {
            // Typing complete, remove cursor
            element.classList.remove('typing');
        }
    }
    
    type();
}

function getAIResponse(userMessage) {
    console.log('User input:', userMessage); // Debug log
    
    const responses = {
        'How is today\'s business status?': 'I\'ll answer about today\'s business status. Currently, 10 staff members are working on 18 tasks with an overall progress rate of 75%. Liu Mei from the Supply Chain Management Department is showing excellent leadership.',
        'Tell me about team progress': 'I\'ll tell you about the team\'s progress. All departments are cooperating to advance projects, and we\'re confirming progress through weekly meetings. Risk management is also being handled appropriately.',
        'Are there any problem tasks?': 'Currently, there are no particularly problematic tasks, but fine adjustments are needed for the tariff rate update work. The entire team is handling this together.',
        'default': 'Thank you. If you have any questions about the JRISE system, please feel free to ask. I can also help with business analysis and report creation.'
    };
    
    // Check September 2025 shipping related questions
    if (userMessage.includes('September') && userMessage.includes('shipping') && userMessage.includes('remaining')) {
        console.log('Matched September shipping question'); // Debug log
        return 'ABC-300 (2,000 units) and XYZ-210 (1,200 units). Both are currently in the inspection process and will be completed on September 18th, 2025 if proceeding as planned. This information is from the latest progress report of the production management system.\n\n(Source: Production Management System "FactoryTrack" September 12th, 2025 update report)';
    }
    
    // Check double-check related questions
    if (userMessage.includes('double-check') && userMessage.includes('line')) {
        console.log('Matched double-check question'); // Debug log
        return 'Currently implemented in the smartphone component assembly line and semiconductor module sealing line. Specifically, we conduct 2-stage inspection after assembly and before final shipment, reducing defect rate from an average of 0.8% to 0.3%. Other lines are scheduled for gradual introduction starting in October.\n\n(Source: Quality Management Department improvement activity report 2025-Q3)';
    }
    
    // Check customer number change related questions
    if ((userMessage.includes('customer') || userMessage.includes('clients')) && (userMessage.includes('shipping') || userMessage.includes('adjustment'))) {
        console.log('Matched customer number change question'); // Debug log
        return 'Two new distributors have been added, but there is currently no impact on total demand or delivery dates. However, depending on the initial order conditions of new customers, we may adjust production allocation from October onwards. The supply chain team is already preparing 3 adjustment scenarios.\n\n(Source: Sales Department and SCM Department joint regular meeting minutes September 10th)';
    }
    
    // Check Tanaka follow-up related questions
    if (userMessage.includes('Tanaka') && (userMessage.includes('follow') || userMessage.includes('confirm') || userMessage.includes('adjust'))) {
        console.log('Matched Tanaka follow-up question'); // Debug log
        return 'TASK_NOTIFICATION'; // Special marker to trigger button display
    }
    
    // Check other preset questions
    for (let key in responses) {
        if (userMessage.includes(key)) {
            console.log('Matched preset question:', key); // Debug log
            return responses[key];
        }
    }
    
    console.log('Using default response'); // Debug log
    return responses.default;
}

function scrollToBottom() {
    const messagesContainer = document.getElementById('aiChatMessages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Close dialog when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('aiChatModal');
    const container = document.querySelector('.ai-chat-container');
    
    if (event.target === modal) {
        closeAIChat();
    }
});

// Task notification button handler functions
function executeTaskNotification() {
    const messagesContainer = document.getElementById('aiChatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'ai-message';
    
    const currentTime = new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    messageDiv.innerHTML = `
        <div class="ai-message-avatar">
            <img src="aiagent.png" alt="AI Agent" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
        </div>
        <div class="ai-message-content">
            <p id="typing-text"></p>
            <span class="ai-message-time">${currentTime}</span>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
    
    // Display execution confirmation message
    typeWriterEffect('Task notification sent to Tanaka Taro.', messageDiv.querySelector('#typing-text'));
}

function cancelTaskNotification() {
    const messagesContainer = document.getElementById('aiChatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'ai-message';
    
    const currentTime = new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    messageDiv.innerHTML = `
        <div class="ai-message-avatar">
            <img src="aiagent.png" alt="AI Agent" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
        </div>
        <div class="ai-message-content">
            <p id="typing-text"></p>
            <span class="ai-message-time">${currentTime}</span>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
    
    // Display cancellation confirmation message
    typeWriterEffect('Task notification cancelled. Please contact Tanaka manually if needed.', messageDiv.querySelector('#typing-text'));
}



// Initialize card interactions
function initializeCardInteractions() {
    const infoCards = document.querySelectorAll('.info-card');
    
    infoCards.forEach(card => {
        const header = card.querySelector('.card-header');
        const content = card.querySelector('.card-content');
        const chevron = card.querySelector('.fa-chevron-down');
        
        if (!header || !content || !chevron) return;
        
        // Initial state: content displayed (open by default)
        content.style.display = 'block';
        chevron.style.transform = 'rotate(0deg)';
        
        header.addEventListener('click', function() {
            const isExpanded = content.style.display !== 'none';
            
            if (isExpanded) {
                // Collapse card
                content.style.display = 'none';
                chevron.style.transform = 'rotate(-90deg)';
                
                // Add collapse animation
                content.style.transition = 'all 0.3s ease';
                content.style.opacity = '0';
                content.style.transform = 'translateY(-10px)';
            } else {
                // Expand card
                content.style.display = 'block';
                chevron.style.transform = 'rotate(0deg)';
                
                // Add expand animation
                content.style.opacity = '0';
                content.style.transform = 'translateY(-10px)';
                
                setTimeout(() => {
                    content.style.transition = 'all 0.3s ease';
                    content.style.opacity = '1';
                    content.style.transform = 'translateY(0)';
                }, 10);
            }
        });
    });
}

// ------------------ Dashboard Rendering ------------------
function initializeDashboard() {
    const kpiContainer = document.getElementById('dashboardKpis');
    const riskContainer = document.getElementById('dashboardRisks');
    const customerContainer = document.getElementById('topCustomersList');
    if (!kpiContainer || !riskContainer || !customerContainer) return;

    // Enhanced KPI data with visualization types
    const kpis = [
        { 
            id: 'revenue', 
            icon: 'fa-dollar-sign', 
            label: 'Monthly Revenue', 
            value: '$1.08M', 
            progress: 90, 
            targetText: '90% of $1.2M', 
            trend: '+8%', 
            trendClass: 'up',
            type: 'circular',
            sparkline: [720, 780, 850, 920, 980, 1080]
        },
        { 
            id: 'grossMargin', 
            icon: 'fa-chart-pie', 
            label: 'Gross Margin', 
            value: '32.1%', 
            progress: 32, 
            targetText: 'Target: 35%', 
            trend: '+0.6%', 
            trendClass: 'up',
            type: 'gauge',
            segments: [{ value: 32.1, total: 35, color: '#667eea' }]
        },
        { 
            id: 'projectsHealthy', 
            icon: 'fa-heart', 
            label: 'Healthy Projects', 
            value: '68%', 
            progress: 68, 
            targetText: 'Target: 75%', 
            trend: '-2%', 
            trendClass: 'down',
            type: 'donut',
            breakdown: [{ label: 'Healthy', value: 68, color: '#10b981' }, { label: 'At Risk', value: 32, color: '#e5e7eb' }]
        },
        { 
            id: 'openRisks', 
            icon: 'fa-triangle-exclamation', 
            label: 'Open Risks', 
            value: '14', 
            progress: 140, 
            targetText: 'Target: ≤ 10', 
            trend: '+3', 
            trendClass: 'down',
            type: 'bar',
            breakdown: [{ label: 'High', value: 5 }, { label: 'Med', value: 6 }, { label: 'Low', value: 3 }]
        },
        { 
            id: 'utilization', 
            icon: 'fa-user-clock', 
            label: 'Billable Utilization', 
            value: '74%', 
            progress: 74, 
            targetText: 'Target: 78%', 
            trend: '+1%', 
            trendClass: 'up',
            type: 'line',
            sparkline: [68, 70, 72, 71, 73, 74]
        },
        { 
            id: 'sla', 
            icon: 'fa-bolt', 
            label: 'SLA Achievement', 
            value: '96.2%', 
            progress: 96, 
            targetText: 'Target: 98%', 
            trend: '+0.4%', 
            trendClass: 'up',
            type: 'radial',
            segments: [{ current: 96.2, target: 98 }]
        }
    ];

    const risks = [
        { type: 'financial', title: 'Budget burn rate > 110% in Project Orion', source: 'PMO', date: 'Sep 18', severity: 'high' },
        { type: 'operational', title: 'Milestone M3 delayed by 12 days (LogiX)', source: 'Jira', date: 'Sep 17', severity: 'medium' },
        { type: 'supply-chain', title: 'Supplier ZK contract renewal stalled', source: 'Procurement', date: 'Sep 16', severity: 'high' },
        { type: 'security', title: 'P1 incident MTTR above threshold this week', source: 'Ops', date: 'Sep 15', severity: 'high' },
        { type: 'market', title: 'Top client downsizing Q4 order by 8%', source: 'Sales', date: 'Sep 14', severity: 'medium' }
    ];

    const customers = [
        { name: 'ABC Corporation', value: '$2.5M', health: 84 },
        { name: 'Tech Solutions Ltd', value: '$1.9M', health: 73 },
        { name: 'Global Trade Inc', value: '$1.6M', health: 65 },
        { name: 'Digital Innovations Co', value: '$1.2M', health: 78 },
        { name: 'Asia Logistics Group', value: '$0.9M', health: 59 }
    ];


    renderKpis(kpis, kpiContainer);
    renderRisks(risks, riskContainer);
    renderCustomers(customers, customerContainer);
    setupDashboardFilters();
    initializeCardInteractions();
    renderOpsCharts();
    renderServiceStatus();
    renderOpsActivities();
}

function renderKpis(kpis, container) {
    container.innerHTML = '';
    kpis.forEach(k => {
        const card = document.createElement('div');
        card.className = `kpi-mini-card kpi-${k.type}`;
        card.setAttribute('data-kpi', k.id);
        
        let visualizationHtml = '';
        switch(k.type) {
            case 'circular':
                visualizationHtml = renderCircularChart(k);
                break;
            case 'gauge':
                visualizationHtml = renderGaugeChart(k);
                break;
            case 'donut':
                visualizationHtml = renderDonutChart(k);
                break;
            case 'bar':
                visualizationHtml = renderBarChart(k);
                break;
            case 'line':
                visualizationHtml = renderLineChart(k);
                break;
            case 'radial':
                visualizationHtml = renderRadialChart(k);
                break;
            default:
                visualizationHtml = `<div class="progress-bar"><div class="progress-fill" style="width:${Math.min(k.progress, 100)}%"></div></div>`;
        }
        
        card.innerHTML = `
            <div class="metric-icon"><i class="fas ${k.icon}"></i></div>
            <div class="metric-value">${k.value}</div>
            <div class="metric-label">${k.label}</div>
            <div class="kpi-visualization">${visualizationHtml}</div>
            <div class="kpi-sub">${k.targetText}</div>
            <div class="metric-trend ${k.trendClass}"><i class="fas ${k.trendClass === 'up' ? 'fa-arrow-up' : (k.trendClass === 'down' ? 'fa-arrow-down' : 'fa-minus')}"></i><span>${k.trend}</span></div>
        `;
        container.appendChild(card);
    });
}

function renderCircularChart(kpi) {
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (kpi.progress / 100) * circumference;
    
    return `
        <div class="circular-chart">
            <svg viewBox="0 0 50 50" class="circular-chart-svg">
                <circle cx="25" cy="25" r="${radius}" fill="none" stroke="#e5e7eb" stroke-width="3"/>
                <circle cx="25" cy="25" r="${radius}" fill="none" stroke="#667eea" stroke-width="3" 
                        stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" 
                        stroke-linecap="round" transform="rotate(-90 25 25)" class="progress-ring"/>
            </svg>
            <div class="sparkline">${renderSparkline(kpi.sparkline)}</div>
        </div>
    `;
}

function renderGaugeChart(kpi) {
    const percentage = (kpi.segments[0].value / kpi.segments[0].total) * 100;
    const rotation = (percentage / 100) * 180 - 90;
    
    return `
        <div class="gauge-chart">
            <div class="gauge-container">
                <div class="gauge-fill" style="background: conic-gradient(from 0deg, #667eea 0%, #667eea ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)"></div>
                <div class="gauge-needle" style="transform: rotate(${rotation}deg)"></div>
            </div>
        </div>
    `;
}

function renderDonutChart(kpi) {
    const total = kpi.breakdown.reduce((sum, item) => sum + item.value, 0);
    let cumulativePercentage = 0;
    let gradientStops = [];
    
    kpi.breakdown.forEach(item => {
        const percentage = (item.value / total) * 100;
        gradientStops.push(`${item.color} ${cumulativePercentage}%, ${item.color} ${cumulativePercentage + percentage}%`);
        cumulativePercentage += percentage;
    });
    
    return `
        <div class="donut-chart">
            <div class="donut-ring" style="background: conic-gradient(${gradientStops.join(', ')})"></div>
            <div class="donut-center">${kpi.breakdown[0].value}%</div>
        </div>
    `;
}

function renderBarChart(kpi) {
    const maxValue = Math.max(...kpi.breakdown.map(item => item.value));
    const bars = kpi.breakdown.map(item => {
        const height = (item.value / maxValue) * 100;
        return `<div class="mini-bar" style="height: ${height}%" title="${item.label}: ${item.value}"></div>`;
    }).join('');
    
    return `
        <div class="bar-chart">
            <div class="bars-container">${bars}</div>
            <div class="bar-labels">${kpi.breakdown.map(item => `<span>${item.label}</span>`).join('')}</div>
        </div>
    `;
}

function renderLineChart(kpi) {
    return `
        <div class="line-chart">
            ${renderSparkline(kpi.sparkline)}
        </div>
    `;
}

function renderRadialChart(kpi) {
    const percentage = (kpi.segments[0].current / kpi.segments[0].target) * 100;
    
    return `
        <div class="radial-chart">
            <div class="radial-progress" style="--progress: ${percentage}%">
                <div class="radial-inner">${kpi.segments[0].current}%</div>
            </div>
        </div>
    `;
}

function renderSparkline(data) {
    if (!data || data.length === 0) return '';
    
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    
    const points = data.map((value, index) => {
        const x = (index / (data.length - 1)) * 100;
        const y = 100 - ((value - min) / range) * 100;
        return `${x},${y}`;
    }).join(' ');
    
    return `
        <svg class="sparkline-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polyline points="${points}" fill="none" stroke="#667eea" stroke-width="2" vector-effect="non-scaling-stroke"/>
        </svg>
    `;
}

function renderRisks(risks, container) {
    container.innerHTML = '';
    risks.forEach((r, index) => {
        const item = document.createElement('div');
        item.className = `risk-item ${r.severity}`;
        item.style.animationDelay = `${index * 0.1}s`;
        
        const typeIcons = {
            'financial': 'fa-dollar-sign',
            'operational': 'fa-cogs',
            'supply-chain': 'fa-truck',
            'security': 'fa-shield-alt',
            'market': 'fa-chart-line'
        };
        
        const severityBadges = {
            'high': '<i class="fas fa-exclamation-triangle"></i> High',
            'medium': '<i class="fas fa-exclamation-circle"></i> Medium',
            'low': '<i class="fas fa-info-circle"></i> Low'
        };
        
        item.innerHTML = `
            <div class="risk-info">
                <div class="risk-header">
                    <h4 class="risk-title">${r.title}</h4>
                    <span class="risk-severity ${r.severity}">${severityBadges[r.severity] || severityBadges.medium}</span>
                </div>
                <div class="risk-meta">
                    <span class="risk-type">
                        <i class="fas fa-tag"></i>
                        ${r.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                    <span class="risk-source">
                        <i class="fas fa-source"></i>
                        ${r.source}
                    </span>
                    <span class="risk-date">
                        <i class="fas fa-clock"></i>
                        ${r.date}
                    </span>
                </div>
            </div>
            <div class="risk-actions">
                <button class="btn-follow-up" onclick="handleRiskAction('follow', '${r.type}')">
                    <i class="fas fa-arrow-right"></i> Follow up
                </button>
                <button class="btn-decline" onclick="handleRiskAction('dismiss', '${r.type}')">
                    <i class="fas fa-times"></i> Dismiss
                </button>
                <button class="btn-show" onclick="handleRiskAction('show', '${r.type}')">
                    <i class="fas fa-eye"></i> Details
                </button>
            </div>
        `;
        container.appendChild(item);
    });
}

function handleRiskAction(action, riskType) {
    console.log(`Risk action: ${action} for ${riskType}`);
    // Add visual feedback
    const button = event.target.closest('button');
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
}

function renderCustomers(customers, container) {
    container.innerHTML = '';
    customers.forEach(c => {
        const row = document.createElement('div');
        row.className = 'top-customer';
        row.innerHTML = `
            <div class="top-customer-name">${c.name}</div>
            <div class="top-customer-value">${c.value}</div>
            <div class="top-customer-health"><div class="health-bar"><span style="width:${c.health}%"></span></div><span class="health-text">${c.health}</span></div>
        `;
        container.appendChild(row);
    });
}


function setupDashboardFilters() {
    const periodButtons = document.querySelectorAll('#dashboardPeriodSelector .period-btn');
    periodButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            periodButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function renderOpsCharts() {
    const utilEl = document.getElementById('resourceUtilizationChart');
    const slaEl = document.getElementById('slaTrendChart');
    const incidentEl = document.getElementById('incidentVolumeChart');
    const performanceEl = document.getElementById('performanceMetricsChart');
    
    if (utilEl && window.Chart) {
        new Chart(utilEl.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
                datasets: [{
                    label: 'CPU %',
                    data: [68,72,70,73,75,74,69],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102,126,234,0.1)',
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Memory %',
                    data: [45,48,52,49,53,51,47],
                    borderColor: '#764ba2',
                    backgroundColor: 'rgba(118,75,162,0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { 
                responsive: true, 
                maintainAspectRatio: false, 
                plugins: { 
                    legend: { 
                        display: true,
                        position: 'top',
                        labels: { color: '#6b7280', font: { size: 11 } }
                    } 
                }, 
                scales: { 
                    y: { 
                        min: 0, 
                        max: 100, 
                        ticks: { stepSize: 25, color: '#9ca3af', font: { size: 10 } },
                        grid: { color: 'rgba(102,126,234,0.1)' }
                    },
                    x: {
                        ticks: { color: '#9ca3af', font: { size: 10 } },
                        grid: { color: 'rgba(102,126,234,0.05)' }
                    }
                } 
            }
        });
    }
    
    if (slaEl && window.Chart) {
        new Chart(slaEl.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Met SLA','Breached SLA'],
                datasets: [{
                    data: [96.2, 3.8],
                    backgroundColor: ['#667eea', 'rgba(102,126,234,0.2)'],
                    borderWidth: 0
                }]
            },
            options: { 
                responsive: true, 
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: { 
                    legend: { 
                        display: true,
                        position: 'bottom',
                        labels: { color: '#6b7280', font: { size: 11 } }
                    } 
                }
            }
        });
    }

    if (incidentEl && window.Chart) {
        new Chart(incidentEl.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Week 1','Week 2','Week 3','Week 4'],
                datasets: [{
                    label: 'P1',
                    data: [2,1,0,1],
                    backgroundColor: '#667eea'
                }, {
                    label: 'P2',
                    data: [5,3,4,2],
                    backgroundColor: 'rgba(102,126,234,0.7)'
                }, {
                    label: 'P3',
                    data: [8,12,6,9],
                    backgroundColor: 'rgba(102,126,234,0.4)'
                }]
            },
            options: { 
                responsive: true, 
                maintainAspectRatio: false,
                scales: {
                    x: { 
                        stacked: true,
                        ticks: { color: '#9ca3af', font: { size: 10 } },
                        grid: { display: false }
                    },
                    y: { 
                        stacked: true,
                        ticks: { color: '#9ca3af', font: { size: 10 } },
                        grid: { color: 'rgba(102,126,234,0.1)' }
                    }
                },
                plugins: { 
                    legend: { 
                        display: true,
                        position: 'top',
                        labels: { color: '#6b7280', font: { size: 11 } }
                    } 
                }
            }
        });
    }

    if (performanceEl && window.Chart) {
        new Chart(performanceEl.getContext('2d'), {
            type: 'radar',
            data: {
                labels: ['CPU','Memory','Disk I/O','Network','Response Time','Throughput'],
                datasets: [{
                    label: 'Current',
                    data: [75,68,82,90,85,78],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102,126,234,0.1)',
                    pointBackgroundColor: '#667eea',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#667eea'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                elements: {
                    line: {
                        borderWidth: 2
                    }
                },
                scales: {
                    r: {
                        angleLines: {
                            color: 'rgba(102,126,234,0.1)'
                        },
                        grid: {
                            color: 'rgba(102,126,234,0.1)'
                        },
                        pointLabels: {
                            color: '#6b7280',
                            font: { size: 10 }
                        },
                        ticks: {
                            color: '#9ca3af',
                            font: { size: 9 },
                            backdropColor: 'transparent'
                        },
                        min: 0,
                        max: 100
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}

function renderServiceStatus() {
    const container = document.getElementById('serviceStatusGrid');
    if (!container) return;

    const services = [
        { name: 'API Gateway', status: 'healthy', uptime: '99.9%', response: '120ms' },
        { name: 'Database', status: 'healthy', uptime: '99.8%', response: '45ms' },
        { name: 'Cache Layer', status: 'warning', uptime: '98.2%', response: '15ms' },
        { name: 'Message Queue', status: 'healthy', uptime: '99.7%', response: '8ms' },
        { name: 'File Storage', status: 'healthy', uptime: '99.9%', response: '200ms' },
        { name: 'CDN', status: 'degraded', uptime: '97.5%', response: '350ms' }
    ];

    container.innerHTML = services.map(service => `
        <div class="service-status-card ${service.status}">
            <div class="service-status-indicator"></div>
            <div class="service-info">
                <div class="service-name">${service.name}</div>
                <div class="service-metrics">
                    <span class="service-uptime">${service.uptime}</span>
                    <span class="service-response">${service.response}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderOpsActivities() {
    const container = document.getElementById('opsActivitiesList');
    if (!container) return;

    const activities = [
        { time: '2 min ago', type: 'deployment', message: 'API Gateway v2.1.3 deployed successfully', user: 'DevOps Bot' },
        { time: '15 min ago', type: 'alert', message: 'High memory usage alert resolved on DB-02', user: 'John Chen' },
        { time: '1 hour ago', type: 'maintenance', message: 'Scheduled maintenance completed for Cache Layer', user: 'System' },
        { time: '2 hours ago', type: 'incident', message: 'P2 incident #INC-2024-0892 resolved', user: 'Sarah Kim' },
        { time: '3 hours ago', type: 'deployment', message: 'Frontend v1.8.2 rolled back due to performance issues', user: 'DevOps Bot' }
    ];

    container.innerHTML = activities.map(activity => `
        <div class="ops-activity-item">
            <div class="activity-icon ${activity.type}">
                <i class="fas ${getActivityIcon(activity.type)}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-message">${activity.message}</div>
                <div class="activity-meta">
                    <span class="activity-user">${activity.user}</span>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function getActivityIcon(type) {
    const icons = {
        deployment: 'fa-rocket',
        alert: 'fa-exclamation-triangle',
        maintenance: 'fa-wrench',
        incident: 'fa-bug'
    };
    return icons[type] || 'fa-info-circle';
}

// Staff detail functions
function showStaffDetail(staffId) {
    // Hide all views
    document.querySelectorAll('.content').forEach(view => {
        view.style.display = 'none';
    });
    
    // Show staff detail view
    document.querySelector('.staff-detail-view').style.display = 'block';
    
    // Load staff data
    loadStaffData(staffId);
}

function showStaffReport() {
    // Hide all views
    document.querySelectorAll('.content').forEach(view => {
        view.style.display = 'none';
    });
    
    // Show staff report view
    document.querySelector('.staff-report-view').style.display = 'block';
}

function loadStaffData(staffId) {
    // Staff data for Emma Thompson
    const staffData = {
        'emma-thompson': {
            name: 'Emma Thompson',
            position: 'Project Manager',
            department: 'Supply Chain Management',
            location: 'Shanghai',
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face',
            keyActivities: [
                {
                    icon: 'fas fa-users',
                    title: 'Team Meeting',
                    description: 'Conducted weekly team standup meeting with 8 team members to discuss project milestones and address blockers',
                    time: '9:00 AM - 10:00 AM'
                },
                {
                    icon: 'fas fa-chart-line',
                    title: 'Project Review',
                    description: 'Reviewed Q4 project progress and identified potential risks in supply chain operations',
                    time: '2:00 PM - 3:30 PM'
                },
                {
                    icon: 'fas fa-file-alt',
                    title: 'Documentation Update',
                    description: 'Updated project documentation and status reports for ABC Corporation client review',
                    time: '4:00 PM - 5:00 PM'
                },
                {
                    icon: 'fas fa-phone',
                    title: 'Client Call',
                    description: 'Conference call with ABC Corporation stakeholders to discuss delivery timeline adjustments',
                    time: '10:30 AM - 11:15 AM'
                },
                {
                    icon: 'fas fa-truck',
                    title: 'Supply Chain Analysis',
                    description: 'Analyzed current supply chain bottlenecks and proposed optimization strategies',
                    time: '1:00 PM - 2:00 PM'
                },
                {
                    icon: 'fas fa-clipboard-check',
                    title: 'Quality Assurance Review',
                    description: 'Reviewed QA reports and coordinated with quality control team on process improvements',
                    time: '3:30 PM - 4:00 PM'
                },
                {
                    icon: 'fas fa-handshake',
                    title: 'Vendor Meeting',
                    description: 'Met with key suppliers to negotiate better terms and ensure delivery commitments',
                    time: '11:30 AM - 12:30 PM'
                }
            ],
            tasks: [
                {
                    title: 'Complete Q4 Budget Review',
                    description: 'Review and finalize Q4 project budget allocation for all active supply chain projects',
                    priority: 'high',
                    completed: false
                },
                {
                    title: 'Prepare Client Presentation',
                    description: 'Create comprehensive presentation slides for ABC Corporation quarterly business review',
                    priority: 'medium',
                    completed: true
                },
                {
                    title: 'Update Project Timeline',
                    description: 'Revise project timeline based on recent supply chain disruptions and vendor delays',
                    priority: 'low',
                    completed: false
                },
                {
                    title: 'Vendor Contract Negotiations',
                    description: 'Finalize contract terms with three key suppliers for 2026 operations',
                    priority: 'high',
                    completed: false
                },
                {
                    title: 'Risk Assessment Report',
                    description: 'Complete comprehensive risk assessment for supply chain vulnerabilities',
                    priority: 'medium',
                    completed: true
                },
                {
                    title: 'Team Performance Reviews',
                    description: 'Conduct quarterly performance reviews for direct reports (8 team members)',
                    priority: 'medium',
                    completed: false
                },
                {
                    title: 'Process Optimization Study',
                    description: 'Analyze current logistics processes and identify efficiency improvements',
                    priority: 'low',
                    completed: false
                },
                {
                    title: 'Inventory Management Audit',
                    description: 'Review inventory levels and optimize stock management strategies',
                    priority: 'high',
                    completed: true
                },
                {
                    title: 'Stakeholder Communication Plan',
                    description: 'Develop Q1 2026 communication strategy for key stakeholders and clients',
                    priority: 'medium',
                    completed: false
                },
                {
                    title: 'Technology Integration Assessment',
                    description: 'Evaluate new supply chain management software solutions',
                    priority: 'low',
                    completed: false
                }
            ],
            futureActions: [
                {
                    icon: 'fas fa-calendar-check',
                    title: 'Client Meeting Preparation',
                    description: 'Prepare comprehensive presentation for ABC Corporation quarterly business review meeting, including KPI analysis and future roadmap',
                    deadline: 'Dec 15, 2025'
                },
                {
                    icon: 'fas fa-chart-bar',
                    title: 'Q1 2026 Planning Session',
                    description: 'Organize and lead Q1 2026 project planning session with all stakeholders, including budget allocation and resource planning',
                    deadline: 'Dec 20, 2025'
                },
                {
                    icon: 'fas fa-users-cog',
                    title: 'Team Restructuring Initiative',
                    description: 'Lead team restructuring to optimize supply chain operations and improve cross-functional collaboration',
                    deadline: 'Jan 10, 2026'
                },
                {
                    icon: 'fas fa-laptop-code',
                    title: 'Digital Transformation Project',
                    description: 'Implement new supply chain management system and train team members on digital tools and processes',
                    deadline: 'Jan 25, 2026'
                },
                {
                    icon: 'fas fa-globe-asia',
                    title: 'Asia-Pacific Expansion Strategy',
                    description: 'Develop comprehensive expansion strategy for supply chain operations across APAC region',
                    deadline: 'Feb 5, 2026'
                },
                {
                    icon: 'fas fa-leaf',
                    title: 'Sustainability Initiative Launch',
                    description: 'Launch green supply chain initiative to reduce carbon footprint and implement sustainable practices',
                    deadline: 'Feb 15, 2026'
                },
                {
                    icon: 'fas fa-shield-alt',
                    title: 'Risk Management Framework',
                    description: 'Establish comprehensive risk management framework for supply chain resilience and business continuity',
                    deadline: 'Mar 1, 2026'
                },
                {
                    icon: 'fas fa-graduation-cap',
                    title: 'Professional Development Program',
                    description: 'Design and implement skills development program for supply chain team members',
                    deadline: 'Mar 15, 2026'
                }
            ]
        }
    };
    
    const staff = staffData[staffId];
    if (!staff) return;
    
    // Update staff info
    document.getElementById('staffDetailAvatar').src = staff.avatar;
    document.getElementById('staffDetailName').textContent = staff.name;
    document.getElementById('staffDetailPosition').textContent = staff.position;
    document.getElementById('staffDetailDepartment').textContent = staff.department;
    document.getElementById('staffDetailLocation').textContent = staff.location;
    document.getElementById('staffDetailTitle').textContent = `${staff.name} - Staff Detail`;
    
    // Load key activities
    loadKeyActivities(staff.keyActivities);
    
    // Load tasks
    loadTasks(staff.tasks);
    
    // Load future actions
    loadFutureActions(staff.futureActions);
}

function loadKeyActivities(activities) {
    const container = document.getElementById('keyActivitiesContent');
    container.innerHTML = '';
    
    activities.forEach(activity => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item';
        activityElement.innerHTML = `
            <div class="activity-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-description">${activity.description}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `;
        container.appendChild(activityElement);
    });
}

function loadTasks(tasks) {
    const container = document.getElementById('tasksContent');
    container.innerHTML = '';
    
    tasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.className = 'task-item';
        taskElement.innerHTML = `
            <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="toggleTask(this)">
            </div>
            <div class="task-content">
                <div class="task-title">${task.title}</div>
                <div class="task-description">${task.description}</div>
            </div>
            <div class="task-priority ${task.priority}">${task.priority}</div>
        `;
        container.appendChild(taskElement);
    });
}

function loadFutureActions(actions) {
    const container = document.getElementById('futureActionsContent');
    container.innerHTML = '';
    
    actions.forEach(action => {
        const actionElement = document.createElement('div');
        actionElement.className = 'future-action-item';
        actionElement.innerHTML = `
            <div class="future-action-icon">
                <i class="${action.icon}"></i>
            </div>
            <div class="future-action-content">
                <div class="future-action-title">${action.title}</div>
                <div class="future-action-description">${action.description}</div>
                <div class="future-action-deadline">Deadline: ${action.deadline}</div>
            </div>
        `;
        container.appendChild(actionElement);
    });
}

function toggleTask(checkbox) {
    checkbox.classList.toggle('checked');
}

function switchTimePeriod(period) {
    // Remove active class from all tabs
    document.querySelectorAll('.time-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Add active class to clicked tab
    event.target.closest('.time-tab').classList.add('active');
    
    // Here you would typically load different data based on the period
    // For now, we'll just show a console message
    console.log(`Switched to ${period} view`);
}
