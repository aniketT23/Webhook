# 📚 Complete Deployment and Usage Guide

## 🚀 How to Deploy and Use the AI PR Reviewer Extension

### Phase 1: Backend Infrastructure Deployment

#### Step 1: Prerequisites Setup
```bash
# Install Azure CLI (if not already installed)
winget install Microsoft.AzureCLI

# Install Azure Developer CLI
winget install Microsoft.Azd

# Install Node.js 18+
winget install OpenJS.NodeJS

# Login to Azure
az login
```

#### Step 2: Deploy Backend Services
```bash
# Navigate to project root
cd ai-pr-reviewer

# Initialize Azure Developer CLI
azd init

# Set environment variables
azd env set AZURE_LOCATION "eastus"  # or your preferred region
azd env set AZURE_ENV_NAME "ai-pr-reviewer-dev"

# Deploy infrastructure and application
azd up
```

This will create:
- ✅ Azure Function App (for webhook processing)
- ✅ Azure OpenAI Service (for AI analysis)
- ✅ Azure Storage Account (for function storage)
- ✅ Application Insights (for monitoring)
- ✅ Key Vault (for secrets management)
- ✅ Managed Identity (for secure authentication)

#### Step 3: Configure Environment Variables

After deployment, set these in your Function App:

1. **Go to Azure Portal** → Your Function App → Configuration
2. **Add Application Settings**:

| Setting | Value | Description |
|---------|-------|-------------|
| `AZURE_DEVOPS_ORG_URL` | `https://dev.azure.com/YourOrg` | Your Azure DevOps organization URL |
| `AZURE_DEVOPS_PAT` | `your-pat-token` | Personal Access Token with Code permissions |

**Create PAT Token**:
1. Go to Azure DevOps → User Settings → Personal Access Tokens
2. Create new token with:
   - **Scopes**: Code (read & write), Project and team (read)
   - **Expiration**: Set appropriate duration
   - **Copy the token** (you won't see it again!)

### Phase 2: Extension Development and Packaging

#### Step 1: Install Extension Tools
```bash
# Install TFS Cross Platform Command Line Interface
npm install -g tfx-cli
```

#### Step 2: Build and Package Extension
```bash
# Install dependencies
npm install

# Build the extension
npm run build

# Create extension package
tfx extension create --manifest-globs vss-extension.json
```

This creates `your-publisher.ai-pr-reviewer-1.0.0.vsix`

### Phase 3: Extension Publication

#### Option A: Private Installation (Recommended for Testing)

1. **Upload to Azure DevOps**:
   - Go to your Azure DevOps organization
   - Click the marketplace icon (shopping bag) → "Manage extensions"
   - Click "Upload new extension"
   - Upload your `.vsix` file
   - Install in your organization

#### Option B: Public Marketplace (For Public Release)

1. **Create Publisher Account**:
   ```bash
   tfx extension publisher create
   ```

2. **Publish Extension**:
   ```bash
   tfx extension publish --manifest-globs vss-extension.json
   ```

### Phase 4: Service Hook Configuration

#### Step 1: Create Service Hook

1. **Navigate to Project Settings**:
   - Go to your Azure DevOps project
   - Click "Project Settings" (gear icon)
   - Select "Service hooks"

2. **Create Web Hook**:
   - Click "+" to create new service hook
   - Select "Web Hooks" service
   - Click "Next"

3. **Configure Trigger**:
   - **Event**: "Pull request created"
   - **Repository**: Choose specific repo or "Any repository"
   - Click "Next"

4. **Configure Action**:
   - **URL**: `https://your-function-app.azurewebsites.net/api/prReviewWebhook`
   - **HTTP headers**: Leave default
   - **Resource details to send**: "All"
   - **Messages to send**: "All"
   - Click "Test" to verify
   - Click "Finish"

#### Step 2: Create Second Hook for Updates

Repeat the above process with:
- **Event**: "Pull request updated"
- Same URL and configuration

### Phase 5: Testing and Usage

#### Step 1: Test the Integration

1. **Create a Test PR**:
   ```bash
   # In any repository where extension is enabled
   git checkout -b test-ai-review
   echo "console.log('Hello World');" > test.js
   git add test.js
   git commit -m "Add test file"
   git push origin test-ai-review
   ```

2. **Create Pull Request**:
   - Go to Azure DevOps
   - Create PR from `test-ai-review` to `main`
   - Watch for AI comments to appear (usually within 30 seconds)

#### Step 2: Monitor Function App

1. **Check Function Logs**:
   - Go to Azure Portal → Your Function App
   - Click "Functions" → "prReviewWebhook"
   - Click "Monitor" to see execution logs

2. **Check Application Insights**:
   - Go to Application Insights resource
   - Check "Live Metrics" for real-time monitoring
   - Use "Logs" for detailed troubleshooting

### 🔧 Configuration Options

#### Hub Configuration

Access the configuration hub:
1. Go to Azure DevOps project
2. Click "Repos" → "AI PR Reviewer" tab
3. Configure settings:

| Setting | Options | Description |
|---------|---------|-------------|
| Review Trigger | All PRs / Draft PRs / Ready PRs | When to trigger reviews |
| AI Model | GPT-4 / GPT-4 Turbo / GPT-3.5 | Which AI model to use |
| Review Depth | Quick / Standard / Thorough | How detailed the review should be |
| Security Focus | On/Off | Emphasize security issues |
| Performance Focus | On/Off | Emphasize performance issues |

#### Custom Prompts

You can customize the AI prompts by modifying the backend code:

```typescript
// In backend/src/index.ts
const prompt = `
You are an expert code reviewer for ${organization} team.
Focus on:
1. Code quality and best practices
2. Security vulnerabilities
3. Performance optimizations
4. Team-specific coding standards

[Your custom instructions here]
`;
```

### 📊 Monitoring and Maintenance

#### Daily Monitoring

1. **Check Function Health**:
   ```bash
   # Get function app status
   az functionapp show --name your-function-app --resource-group your-rg --query "state"
   ```

2. **Monitor Costs**:
   - Azure OpenAI token usage
   - Function execution costs
   - Storage costs

#### Weekly Maintenance

1. **Review AI Comments Quality**:
   - Check PR feedback from team
   - Adjust prompts if needed
   - Update AI model if better versions available

2. **Update Dependencies**:
   ```bash
   # Update function dependencies
   cd backend
   npm update

   # Update extension dependencies
   cd ..
   npm update
   ```

#### Monthly Tasks

1. **Rotate PAT Token** (if expiring)
2. **Review Resource Costs** and optimize
3. **Update AI Model** to latest versions
4. **Backup Configuration** settings

### 🔍 Troubleshooting

#### Common Issues

1. **AI Not Responding**:
   - Check Function App logs
   - Verify Azure OpenAI deployment
   - Check PAT token permissions

2. **Service Hook Not Triggering**:
   - Verify webhook URL is correct
   - Check service hook configuration
   - Test webhook manually

3. **Permission Denied**:
   - Verify PAT token has Code (read & write) permissions
   - Check Managed Identity role assignments

#### Debug Commands

```bash
# Check function app logs
az functionapp log tail --name your-function-app --resource-group your-rg

# Test webhook manually
curl -X POST "https://your-function-app.azurewebsites.net/api/prReviewWebhook" \
  -H "Content-Type: application/json" \
  -d '{"eventType":"test","resource":{"pullRequestId":1}}'

# Check AI service health
az cognitiveservices account show --name your-openai-account --resource-group your-rg
```

### 📈 Scaling and Performance

#### For High-Volume Organizations

1. **Scale Function App**:
   - Increase to Premium plan for better performance
   - Enable Application Insights profiling

2. **Optimize AI Calls**:
   - Implement caching for similar code patterns
   - Use streaming responses for large PRs
   - Batch multiple files in single AI call

3. **Load Balancing**:
   - Deploy multiple Function Apps across regions
   - Use Traffic Manager for distribution

### 🔒 Security Best Practices

1. **PAT Token Security**:
   - Store in Key Vault
   - Use minimum required permissions
   - Rotate regularly
   - Monitor usage

2. **Function App Security**:
   - Enable Authentication/Authorization
   - Use private endpoints for production
   - Enable diagnostic logging

3. **Network Security**:
   - Restrict webhook IP ranges if possible
   - Use Azure API Management for additional security
   - Enable DDoS protection

### 📋 Maintenance Checklist

#### Daily
- [ ] Check Function App health
- [ ] Monitor error rates in Application Insights
- [ ] Review AI comment quality feedback

#### Weekly  
- [ ] Update dependencies
- [ ] Review cost reports
- [ ] Check PAT token expiration

#### Monthly
- [ ] Rotate secrets
- [ ] Update AI models
- [ ] Backup configurations
- [ ] Review and optimize costs

### 🎯 Success Metrics

Track these metrics to measure success:

1. **Technical Metrics**:
   - Function execution success rate (>99%)
   - Average response time (<30 seconds)
   - AI comment accuracy rate

2. **Business Metrics**:
   - Reduction in code review time
   - Decrease in bugs found in production
   - Developer satisfaction scores

3. **Cost Metrics**:
   - Cost per PR review
   - Total monthly operating costs
   - ROI calculation

---

## 🎉 You're Ready!

Your AI PR Reviewer extension is now deployed and configured. Every new pull request will automatically receive intelligent AI-powered code reviews, helping your team catch issues early and maintain high code quality.

For support and questions, check the troubleshooting section above or create an issue in the repository.
