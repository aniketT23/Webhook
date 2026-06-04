// AI PR Reviewer Configuration Hub
// This provides a configuration interface for the AI PR Reviewer extension

interface ExtensionSettings {
    reviewTrigger: string;
    aiModel: string;
    reviewDepth: string;
    securityFocus: boolean;
    performanceFocus: boolean;
    webhookUrl?: string;
}

class AIReviewerHub {
    private settings: ExtensionSettings = {
        reviewTrigger: 'all',
        aiModel: 'gpt-4',
        reviewDepth: 'standard',
        securityFocus: true,
        performanceFocus: true
    };

    constructor() {
        this.initializeHub();
    }

    private initializeHub(): void {
        console.log('Initializing AI Reviewer Hub');
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupUI();
            });
        } else {
            this.setupUI();
        }
    }

    private setupUI(): void {
        // Load saved settings from localStorage
        this.loadSettings();
        
        // Initialize UI elements
        this.initializeUI();
        
        // Set up event handlers
        this.setupEventHandlers();
        
        // Check status
        this.checkStatus();
    }

    private loadSettings(): void {
        try {
            const savedSettings = localStorage.getItem('ai-reviewer-settings');
            if (savedSettings) {
                const parsed = JSON.parse(savedSettings) as ExtensionSettings;
                this.settings = { ...this.settings, ...parsed };
            }
        } catch (error) {
            console.log('No saved settings found, using defaults');
        }
    }

    private initializeUI(): void {
        // Populate form with current settings
        const reviewTrigger = document.getElementById('reviewTrigger') as HTMLSelectElement;
        const aiModel = document.getElementById('aiModel') as HTMLSelectElement;
        const reviewDepth = document.getElementById('reviewDepth') as HTMLSelectElement;
        const securityFocus = document.getElementById('securityFocus') as HTMLInputElement;
        const performanceFocus = document.getElementById('performanceFocus') as HTMLInputElement;
        const webhookUrl = document.getElementById('webhookUrl') as HTMLInputElement;

        if (reviewTrigger) reviewTrigger.value = this.settings.reviewTrigger;
        if (aiModel) aiModel.value = this.settings.aiModel;
        if (reviewDepth) reviewDepth.value = this.settings.reviewDepth;
        if (securityFocus) securityFocus.checked = this.settings.securityFocus;
        if (performanceFocus) performanceFocus.checked = this.settings.performanceFocus;
        if (webhookUrl && this.settings.webhookUrl) {
            webhookUrl.value = this.settings.webhookUrl;
        }
    }

    private setupEventHandlers(): void {
        // Save settings button
        const saveButton = document.getElementById('saveSettings');
        if (saveButton) {
            saveButton.addEventListener('click', () => {
                this.saveSettings();
            });
        }

        // Test buttons
        const testBackend = document.getElementById('testBackend');
        if (testBackend) {
            testBackend.addEventListener('click', () => {
                this.testBackend();
            });
        }

        const testWebhook = document.getElementById('testWebhook');
        if (testWebhook) {
            testWebhook.addEventListener('click', () => {
                this.testWebhook();
            });
        }

        const testAI = document.getElementById('testAI');
        if (testAI) {
            testAI.addEventListener('click', () => {
                this.testAI();
            });
        }

        // Webhook URL input
        const webhookInput = document.getElementById('webhookUrl');
        if (webhookInput) {
            webhookInput.addEventListener('blur', (event) => {
                const input = event.target as HTMLInputElement;
                this.settings.webhookUrl = input.value;
            });
        }
    }

    private saveSettings(): void {
        try {
            // Get form values
            const reviewTrigger = document.getElementById('reviewTrigger') as HTMLSelectElement;
            const aiModel = document.getElementById('aiModel') as HTMLSelectElement;
            const reviewDepth = document.getElementById('reviewDepth') as HTMLSelectElement;
            const securityFocus = document.getElementById('securityFocus') as HTMLInputElement;
            const performanceFocus = document.getElementById('performanceFocus') as HTMLInputElement;

            if (reviewTrigger) this.settings.reviewTrigger = reviewTrigger.value;
            if (aiModel) this.settings.aiModel = aiModel.value;
            if (reviewDepth) this.settings.reviewDepth = reviewDepth.value;
            if (securityFocus) this.settings.securityFocus = securityFocus.checked;
            if (performanceFocus) this.settings.performanceFocus = performanceFocus.checked;

            // Save to localStorage
            localStorage.setItem('ai-reviewer-settings', JSON.stringify(this.settings));

            // Show success message
            this.showNotification('Settings saved successfully!', 'success');

        } catch (error) {
            console.error('Error saving settings:', error);
            this.showNotification('Error saving settings', 'error');
        }
    }

    private checkStatus(): void {
        this.checkBackendStatus();
        this.checkWebhookStatus();
        this.checkAIStatus();
    }

    private checkBackendStatus(): void {
        const statusElement = document.getElementById('backendStatus');
        if (!statusElement) return;

        if (this.settings.webhookUrl) {
            // Try to ping the backend
            fetch(this.settings.webhookUrl.replace('/api/prReviewWebhook', '/api/health'), {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    statusElement.textContent = '✅ Connected';
                    statusElement.className = 'status-indicator success';
                } else {
                    statusElement.textContent = '❌ Connection failed';
                    statusElement.className = 'status-indicator error';
                }
            })
            .catch(() => {
                statusElement.textContent = '❌ Connection error';
                statusElement.className = 'status-indicator error';
            });
        } else {
            statusElement.textContent = '⚪ Not configured';
            statusElement.className = 'status-indicator';
        }
    }

    private checkWebhookStatus(): void {
        const statusElement = document.getElementById('webhookStatus');
        if (!statusElement) return;

        // Check if service hooks are configured
        statusElement.textContent = '⚠️ Manual check required';
        statusElement.className = 'status-indicator warning';
    }

    private checkAIStatus(): void {
        const statusElement = document.getElementById('aiStatus');
        if (!statusElement) return;

        // This would need to test the AI service through the backend
        statusElement.textContent = '⚠️ Test through backend';
        statusElement.className = 'status-indicator warning';
    }

    private testBackend(): void {
        const button = document.getElementById('testBackend') as HTMLButtonElement;
        if (!button) return;

        button.disabled = true;
        button.textContent = 'Testing...';

        setTimeout(() => {
            this.checkBackendStatus();
            this.showNotification('Backend test completed', 'info');
            button.disabled = false;
            button.textContent = 'Test Connection';
        }, 2000);
    }

    private testWebhook(): void {
        const button = document.getElementById('testWebhook') as HTMLButtonElement;
        if (!button) return;

        button.disabled = true;
        button.textContent = 'Testing...';

        try {
            if (!this.settings.webhookUrl) {
                throw new Error('Webhook URL not configured');
            }

            // Send a test payload
            const testPayload = {
                eventType: 'test.webhook',
                resource: {
                    pullRequestId: 0,
                    repository: {
                        id: 'test',
                        name: 'test-repo',
                        project: {
                            id: 'test',
                            name: 'test-project'
                        }
                    },
                    sourceRefName: 'refs/heads/test',
                    targetRefName: 'refs/heads/main',
                    createdBy: {
                        displayName: 'Test User',
                        uniqueName: 'test@example.com'
                    },
                    title: 'Test PR',
                    description: 'Test webhook'
                }
            };

            fetch(this.settings.webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(testPayload)
            })
            .then(response => {
                if (response.ok) {
                    this.showNotification('Webhook test successful!', 'success');
                } else {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
            })
            .catch((error: Error) => {
                console.error('Webhook test failed:', error);
                this.showNotification(`Webhook test failed: ${error.message}`, 'error');
            })
            .finally(() => {
                button.disabled = false;
                button.textContent = 'Test Webhook';
            });

        } catch (error) {
            const err = error as Error;
            console.error('Webhook test failed:', err);
            this.showNotification(`Webhook test failed: ${err.message}`, 'error');
            button.disabled = false;
            button.textContent = 'Test Webhook';
        }
    }

    private testAI(): void {
        const button = document.getElementById('testAI') as HTMLButtonElement;
        if (!button) return;

        button.disabled = true;
        button.textContent = 'Testing...';

        setTimeout(() => {
            this.showNotification('AI test requires backend integration', 'info');
            button.disabled = false;
            button.textContent = 'Test AI';
        }, 1000);
    }

    private showNotification(message: string, type: 'success' | 'error' | 'info'): void {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 20px',
            borderRadius: '4px',
            color: 'white',
            fontWeight: 'bold',
            zIndex: '9999',
            backgroundColor: type === 'success' ? '#28a745' : 
                           type === 'error' ? '#dc3545' : '#007bff'
        });

        // Add to page
        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new AIReviewerHub();
});

// Also initialize immediately if DOM is already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new AIReviewerHub();
    });
} else {
    new AIReviewerHub();
}
