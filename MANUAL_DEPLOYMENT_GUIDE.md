# 🏗️ Manual Azure Deployment Guide - AI PR Reviewer Extension

## 📋 Overview

This guide will walk you through manually deploying your AI PR Reviewer extension using the Azure Portal. We'll create each Azure resource step by step.

---

## 🎯 Resources We'll Create

1. **Resource Group** - Container for all resources
2. **Storage Account** - Required for Azure Functions
3. **Azure OpenAI Service** - For AI-powered code analysis
4. **Function App** - Backend webhook processor
5. **Application Insights** - Monitoring and logging
6. **Log Analytics Workspace** - Advanced logging

---

## 🚀 Step-by-Step Deployment

### Step 1: Create Resource Group

1. **Go to Azure Portal**: https://portal.azure.com
2. **Search for "Resource groups"** in the top search bar
3. **Click "Create"**
4. **Fill in details**:
   - **Subscription**: Visual Studio Professional Subscription
   - **Resource group name**: `rg-ai-pr-reviewer-dev`
   - **Region**: `East US` (or your preferred region)
5. **Click "Review + create"** → **"Create"**

### Step 2: Create Storage Account

1. **Search for "Storage accounts"** in Azure Portal
2. **Click "Create"**
3. **Fill in details**:
   - **Subscription**: Visual Studio Professional Subscription
   - **Resource group**: `rg-ai-pr-reviewer-dev`
   - **Storage account name**: `staiprreviewerdev` (must be globally unique)
   - **Region**: `East US` (same as resource group)
   - **Performance**: Standard
   - **Redundancy**: Locally-redundant storage (LRS)
4. **Click "Review + create"** → **"Create"**

### Step 3: Create Log Analytics Workspace

1. **Search for "Log Analytics workspaces"** in Azure Portal
2. **Click "Create"**
3. **Fill in details**:
   - **Subscription**: Visual Studio Professional Subscription
   - **Resource group**: `rg-ai-pr-reviewer-dev`
   - **Name**: `log-ai-pr-reviewer-dev`
   - **Region**: `East US`
4. **Click "Review + create"** → **"Create"**

### Step 4: Create Application Insights

1. **Search for "Application Insights"** in Azure Portal
2. **Click "Create"**
3. **Fill in details**:
   - **Subscription**: Visual Studio Professional Subscription
   - **Resource group**: `rg-ai-pr-reviewer-dev`
   - **Name**: `appi-ai-pr-reviewer-dev`
   - **Region**: `East US`
   - **Resource Mode**: Workspace-based
   - **Workspace**: Select `log-ai-pr-reviewer-dev`
4. **Click "Review + create"** → **"Create"**

### Step 5: Create Azure OpenAI Service

1. **Search for "Azure OpenAI"** in Azure Portal
2. **Click "Create"**
3. **Fill in details**:
   - **Subscription**: Visual Studio Professional Subscription
   - **Resource group**: `rg-ai-pr-reviewer-dev`
   - **Name**: `oai-ai-pr-reviewer-dev`
   - **Region**: `East US` (check availability)
   - **Pricing tier**: Standard S0
4. **Click "Review + create"** → **"Create"**

#### Configure OpenAI Model Deployment

1. **Go to your OpenAI resource** → **"Model deployments"**
2. **Click "Create new deployment"**
3. **Fill in details**:
   - **Model**: `gpt-4` (or `gpt-4o` if available)
   - **Deployment name**: `gpt-4-deployment` 
   - **Model version**: Latest available
   - **Deployment type**: Standard
   - **Tokens per minute rate limit**: 30K (or as needed)
4. **Click "Create"**

### Step 6: Create Function App

⚠️ **Important**: If you get a quota error, try the solutions below first!

1. **Search for "Function App"** in Azure Portal
2. **Click "Create"**
3. **Fill in details**:
   - **Subscription**: Visual Studio Professional Subscription
   - **Resource group**: `rg-ai-pr-reviewer-dev`
   - **Function App name**: `func-ai-pr-reviewer-dev` (must be globally unique)
   - **Publish**: Code
   - **Runtime stack**: Node.js
   - **Version**: 20 LTS
   - **Region**: `East US` (try different region if quota error)
   - **Operating System**: Linux (recommended) or Windows
   - **Plan type**: Consumption (Serverless) - **See quota solutions below if this fails**

4. **Storage tab**:
   - **Storage account**: Select `staiprreviewerdev`

5. **Monitoring tab**:
   - **Enable Application Insights**: Yes
   - **Application Insights**: Select `appi-ai-pr-reviewer-dev`

6. **Click "Review + create"** → **"Create"**

---

## 🚨 Function App Quota Error Solutions

If you get the error: **"Quota exceeded for : 0 VMs allowed, 1 VMs requested"**, try these solutions:

### Solution 1: Try Different Regions
Azure regions have different quota availability. Try creating the Function App in these regions:
- **West US 2**
- **Central US** 
- **South Central US**
- **West Europe**
- **UK South**

### Solution 2: Use App Service Plan (Instead of Consumption)
If Consumption plan quota is exceeded, create an App Service Plan:

1. **Go back to Function App creation**
2. **Hosting tab** → **Plan type**: `App Service Plan`
3. **Create new App Service Plan**:
   - **Name**: `asp-ai-pr-reviewer-dev`
   - **SKU**: `Basic B1` (cheapest option ~$13/month)
   - **Operating System**: Linux
4. **Continue with Function App creation**

### Solution 3: Request Quota Increase
1. **Go to Azure Portal** → **Help + support**
2. **Create support request**
3. **Issue type**: Service and subscription limits (quotas)
4. **Problem type**: Compute-VM (cores-vCPUs) subscription limit increases
5. **Request increase** for your region

### Solution 4: Alternative - Use Container Apps (Advanced)
If Function Apps are completely unavailable, you can deploy as a Container App:

1. **Create Container Apps Environment**
2. **Deploy your function as a container**
3. **Configure HTTP trigger endpoints**

**For now, try Solution 1 (different region) or Solution 2 (App Service Plan)**

---

## ⚙️ Configuration Steps

### Step 7: Configure Function App Settings

1. **Go to your Function App** → **"Configuration"** → **"Application settings"**
2. **Add these application settings**:

```
AZURE_OPENAI_ENDPOINT=https://oai-ai-pr-reviewer-dev.openai.azure.com/
AZURE_OPENAI_API_KEY=[Get from OpenAI resource → Keys and Endpoint]
AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4-deployment
AZURE_DEVOPS_PERSONAL_ACCESS_TOKEN=[Your Azure DevOps PAT - see below]
WEBSITE_NODE_DEFAULT_VERSION=~20
FUNCTIONS_WORKER_RUNTIME=node
FUNCTIONS_EXTENSION_VERSION=~4
```

3. **Click "Save"**

### Step 8: Get Required Keys and Tokens

#### Azure OpenAI API Key:
1. **Go to your OpenAI resource** → **"Keys and Endpoint"**
2. **Copy "KEY 1"** and the **Endpoint URL**

#### Azure DevOps Personal Access Token:
1. **Go to Azure DevOps** → **User Settings** → **Personal Access Tokens**
2. **Click "New Token"**
3. **Configure**:
   - **Name**: `AI PR Reviewer Extension`
   - **Expiration**: 1 year (or as needed)
   - **Scopes**: 
     - ✅ Code (read & write)
     - ✅ Pull Request (read & write)
     - ✅ Project and team (read)
4. **Copy the generated token** (save it securely!)

### Step 9: Enable Function App Identity

1. **Go to Function App** → **"Identity"**
2. **System assigned tab** → **Turn "On"**
3. **Click "Save"** → **"Yes"**
4. **Copy the Object (principal) ID** for later use

---

## 📤 Deploy Function Code

### Option A: Deploy from VS Code

1. **Install Azure Functions extension** in VS Code
2. **Sign in to Azure** in VS Code
3. **Right-click on Function App** in Azure explorer
4. **Select "Deploy to Function App"**
5. **Select your local `backend` folder**

### Option B: Deploy via ZIP

1. **Build your function locally**:
   ```bash
   cd backend
   npm install
   npm run build
   ```

2. **Create deployment package**:
   - Zip the entire `backend` folder contents
   - Include: `dist/`, `node_modules/`, `package.json`, `host.json`

3. **Upload via Portal**:
   - **Go to Function App** → **"Deployment Center"**
   - **Choose "ZIP Deploy"**
   - **Upload your zip file**

### Option C: Deploy via Azure CLI

```bash
# Install Azure CLI if not already installed
az login

# Deploy the function
cd backend
func azure functionapp publish func-ai-pr-reviewer-dev
```

---

## 🔧 Configure CORS (Important!)

1. **Go to Function App** → **"CORS"**
2. **Add these allowed origins**:
   ```
   https://dev.azure.com
   https://*.visualstudio.com
   https://localhost:8080
   http://localhost:8080
   ```
3. **Click "Save"**

---

## 🧪 Test Your Deployment

### Step 10: Test the Function

1. **Go to Function App** → **"Functions"**
2. **Click on your function** (should see `health` and `webhook/pr-review`)
3. **Click "Test/Run"**
4. **Test health endpoint**:
   - **HTTP method**: GET
   - **Click "Run"**
   - **Should return**: `{"status":"healthy",...}`

5. **Test webhook endpoint**:
   - **HTTP method**: POST
   - **Body**: Paste the content from `test-payload.json`
   - **Click "Run"**
   - **Should return**: Mock AI analysis response

### Step 11: Get Function URL

1. **Go to Function App** → **"Functions"** → **"webhook"**
2. **Click "Get Function Url"**
3. **Copy the URL** - you'll need this for Azure DevOps configuration

Example URL:
```
https://func-ai-pr-reviewer-dev.azurewebsites.net/api/webhook/pr-review?code=xyz...
```

---

## 📊 Monitoring Setup

### Step 12: Configure Monitoring

1. **Application Insights Dashboard**:
   - Go to **Application Insights** → **"Live Metrics"**
   - Monitor real-time function executions

2. **Log Analytics Queries**:
   ```kusto
   traces
   | where cloud_RoleName == "func-ai-pr-reviewer-dev"
   | order by timestamp desc
   | take 50
   ```

3. **Set up Alerts** (optional):
   - **Application Insights** → **"Alerts"**
   - Create alerts for failures or high response times

---

## 🔒 Security Configuration

### Step 13: Configure Managed Identity Access

If using Managed Identity (recommended):

1. **Go to OpenAI resource** → **"Access control (IAM)"**
2. **Click "Add role assignment"**
3. **Select "Cognitive Services OpenAI User"**
4. **Assign to**: Function App's managed identity
5. **Click "Save"**

Then update Function App settings:
- Remove `AZURE_OPENAI_API_KEY`
- Add `AZURE_CLIENT_ID` with the Function App's principal ID

---

## ✅ Deployment Checklist

Before proceeding to Azure DevOps integration:

- [ ] All Azure resources created successfully
- [ ] Function App deployed and running
- [ ] Health endpoint returns 200 OK
- [ ] Webhook endpoint processes test payload
- [ ] Application Insights receiving telemetry
- [ ] CORS configured for Azure DevOps domains
- [ ] Function URL copied for service hook configuration
- [ ] Azure OpenAI deployment working
- [ ] All environment variables configured

---

## 🎯 Next Steps

Once your Azure resources are deployed:

1. **Package your Azure DevOps extension**:
   ```bash
   npm run build
   tfx extension create --manifest-globs vss-extension.json
   ```

2. **Install in Azure DevOps**:
   - Upload `.vsix` file to your organization
   - Configure service hooks to use your Function URL

3. **Test end-to-end**:
   - Create a test PR in Azure DevOps
   - Verify webhook triggers your function
   - Check that AI analysis comments appear

---

## 🆘 Common Issues & Solutions

### Function App Issues:
- **"Function not found"**: Check deployment and build process
- **"Unauthorized"**: Verify CORS and authentication settings
- **"Timeout"**: Check Application Insights for detailed errors

### OpenAI Issues:
- **"Model not found"**: Verify deployment name matches configuration
- **"Quota exceeded"**: Check your OpenAI usage limits
- **"Authentication failed"**: Verify API key or managed identity setup

### Azure DevOps Integration:
- **"Webhook not triggered"**: Check service hook configuration
- **"CORS error"**: Ensure Azure DevOps domains are in CORS settings
- **"SSL certificate error"**: Use HTTPS endpoints only

---

## 💰 Cost Optimization Tips

1. **Use Consumption plan** for Function App (pay per execution)
2. **Set OpenAI token limits** to control costs
3. **Configure log retention** in Log Analytics (default 30 days)
4. **Use Standard storage tier** (not Premium)
5. **Monitor usage** with Azure Cost Management

---

## 🔗 Useful Azure Portal Links

- **Resource Groups**: https://portal.azure.com/#view/HubsExtension/BrowseResourceGroups
- **Function Apps**: https://portal.azure.com/#view/HubsExtension/BrowseResource/resourceType/Microsoft.Web%2Fsites/kind/functionapp
- **Azure OpenAI**: https://portal.azure.com/#view/HubsExtension/BrowseResource/resourceType/Microsoft.CognitiveServices%2Faccounts
- **Application Insights**: https://portal.azure.com/#view/HubsExtension/BrowseResource/resourceType/microsoft.insights%2Fcomponents

---

This manual deployment gives you full control over each resource and helps you understand the architecture. Once everything is working, you can automate future deployments using the Bicep templates we created earlier!
