# Copilot Instructions for AI PR Reviewer Extension

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

This is an Azure DevOps extension project that provides AI-powered pull request reviews. Please use the get_vscode_api with a query as input to fetch the latest VS Code API references.

## Project Context
- This is an Azure DevOps extension (not a VS Code extension)
- Built with TypeScript and Node.js
- Integrates with Azure OpenAI for intelligent code review
- Uses Azure Functions for webhook processing
- Follows Azure security best practices with Managed Identity

## Key Technologies
- Azure DevOps Extension SDK
- Azure OpenAI Service
- Azure Functions
- TypeScript/Node.js
- Webpack for bundling

## Code Guidelines
- Use TypeScript strict mode
- Implement proper error handling and logging
- Follow Azure security best practices
- Use Managed Identity for Azure service authentication
- Implement retry logic for API calls
- Include comprehensive JSDoc comments
