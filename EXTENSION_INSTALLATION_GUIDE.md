# 🔗 Azure DevOps Extension Installation & Service Hook Setup Guide

## 📋 **Current Status: Extension Packaged ✅**

Your extension package: `YourPublisherName.ai-pr-reviewer-1.0.0.vsix`
Function URL: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review`

---

## 🎯 **Step 3: Install Extension in Azure DevOps**

### **Method 1: Upload via Azure DevOps Portal (Recommended)**

1. **Navigate to your Azure DevOps Organization**:
   ```
   https://dev.azure.com/[YourOrganization]
   ```

2. **Go to Organization Settings**:
   - Click gear icon (⚙️) in bottom left corner
   - Select "Organization settings"

3. **Access Extensions Management**:
   - Left sidebar → "Extensions"
   - Click "Browse marketplace"
   - Click "Manage extensions" (top right)

4. **Upload Your Extension**:
   - Click "Upload new extension"
   - Browse and select: `YourPublisherName.ai-pr-reviewer-1.0.0.vsix`
   - Click "Upload"
   - Follow installation prompts

---

## 🔗 **Step 4: Configure Service Hooks**

After installing the extension, configure webhooks to trigger on PR events:

### **Setup Service Hook:**

1. **Go to Project Settings**:
   - Navigate to your project in Azure DevOps
   - Click gear icon → "Project settings"

2. **Configure Service Hooks**:
   - Left sidebar → "Service hooks"
   - Click "Create subscription"

3. **Configure PR Events**:
   - **Service**: Select "Web Hooks"
   - **Event**: "Pull request created"
   - **Filters**: 
     - Repository: All repositories (or specific ones)
     - Branch: All branches (or specific ones)

4. **Configure Webhook URL**:
   - **URL**: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review`
   - **HTTP headers**: 
     ```
     Content-Type: application/json
     ```
   - **Basic authentication**: Leave blank
   - **Resource details to send**: All
   - **Messages to send**: All
   - **Detailed messages to send**: All

5. **Test the Service Hook**:
   - Click "Test" to verify connectivity
   - Should return 200 OK status

6. **Create Additional Hooks** (repeat for other events):
   - "Pull request updated"
   - "Pull request merge attempted"

---

## 🧪 **Step 5: Test End-to-End**

### **Create Test Pull Request:**

1. **Create a test branch** in any repository
2. **Make some code changes**
3. **Create a pull request**
4. **Check for AI comments** (should appear within 30 seconds)

### **Monitor Function Logs:**

1. **Azure Portal** → Your Function App
2. **Monitor** → "Live Metrics"
3. Watch for incoming webhook requests

---

## 🔧 **Step 6: Access Configuration Hub**

After installation, access the extension configuration:

1. **Go to any project** in Azure DevOps
2. **Click on the AI PR Reviewer tab** (should appear in navigation)
3. **Configure settings**:
   - Organization URL
   - Webhook endpoint (auto-populated)
   - Test connectivity

---

## ✅ **Success Indicators:**

- [ ] Extension uploaded successfully
- [ ] Service hooks configured for PR events  
- [ ] Test PR triggers webhook (check Function logs)
- [ ] AI analysis comments appear on PRs
- [ ] Configuration hub accessible and functional

---

## 🆘 **Troubleshooting:**

### **Extension Installation Issues:**
- **"Publisher not found"**: Normal for private uploads
- **"Permission denied"**: Need organization admin rights
- **"Invalid package"**: Re-package with `tfx extension create`

### **Service Hook Issues:**
- **"Connection failed"**: Check Function URL and CORS settings
- **"Authentication failed"**: Verify Function App authentication
- **"Timeout"**: Check Function App logs for errors

### **Function Not Triggered:**
- **Check service hook configuration**: URL must be exact
- **Verify CORS settings**: Must include Azure DevOps domains
- **Check Function App logs**: Azure Portal → Monitor → Logs

---

## 🎯 **What Happens Next:**

Once everything is configured:

1. **Developer creates PR** → Service hook triggers
2. **Azure Function receives webhook** → Processes PR data  
3. **AI analyzes code changes** → Generates review comments
4. **Comments posted to PR** → Developer sees feedback
5. **Logs captured** → Monitor via Application Insights

Your AI PR Reviewer is now ready for production use! 🚀
