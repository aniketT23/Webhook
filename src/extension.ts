// Azure DevOps Extension Entry Point for AI PR Reviewer
// This extension provides AI-powered pull request reviews

console.log("AI PR Reviewer extension loaded");

// Simple extension initialization
window.addEventListener('DOMContentLoaded', () => {
    console.log('AI PR Reviewer: DOM loaded');
    
    // Basic extension functionality
    initializeExtension();
});

/**
 * Initialize the extension components
 */
function initializeExtension(): void {
    console.log("AI PR Reviewer initialized");
    
    // Extension is primarily backend-driven through service hooks
    // The main functionality is handled by Azure Functions
    
    // Display status
    const statusMessage = "AI PR Reviewer is active and monitoring pull requests";
    console.log(statusMessage);
}

// Export for module compatibility
export { initializeExtension };
