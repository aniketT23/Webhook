# 🎯 Step 3: Complete End-to-End Testing

## ✅ **Current Status - EXTENSION PUBLISHED!**

Your setup is now complete:
- ✅ Azure Function: Working perfectly - Health & webhook endpoints responding
- ✅ Extension Published: `AniketTiwari.ai-pr-reviewer-at-1.0.0.vsix` successfully uploaded
- ✅ Extension Installed: Ready for configuration in Azure DevOps
- 🎯 **NEXT**: Configure service hooks and test end-to-end

---

## 🚀 **Phase 1: Install Extension in Azure DevOps**

### **Step 3.1: Access Azure DevOps Organization**

1. **Open your browser** and navigate to:
   ```
   https://dev.azure.com/[YourOrganizationName]
   ```
   *(Replace `[YourOrganizationName]` with your actual organization)*

2. **Ensure you have admin permissions** - You need to be an organization administrator to install extensions

### **Step 3.2: Upload Extension**

1. **Click the gear icon** (⚙️) in the bottom left corner of Azure DevOps
2. **Select "Organization settings"**
3. **In the left sidebar, click "Extensions"**
4. **Click "Manage extensions"** (top right button)
5. **Click "Upload new extension"**
6. **Browse and select**: `AniketTiwari.ai-pr-reviewer-at-1.0.0.vsix` ✅ **COMPLETED**
7. **Click "Upload"** ✅ **COMPLETED**
8. **Review the extension details** and click "Install" ✅ **COMPLETED**
9. **Select the organization** where you want to install it ✅ **COMPLETED**
10. **Click "Install"** to confirm ✅ **COMPLETED**

### **Step 3.3: Verify Installation** ✅ **COMPLETED**

- The extension should now appear in your "Installed" extensions list
- You should see "AI PR Reviewer AT" listed as an installed extension

---

## 🔗 **Phase 2: Configure Service Hooks**

### **Step 3.4: Navigate to Project Settings**

1. **Go to any project** in your Azure DevOps organization
2. **Click the gear icon** → **"Project settings"** (not organization settings)
3. **In the left sidebar, click "Service hooks"**

### **Step 3.5: Create Webhook Subscription**

1. **Click "Create subscription"**
2. **Configure the service hook**:

   **Service Selection:**
   - Select **"Web Hooks"**
   - Click **"Next"**

   **Event Configuration:**
   - **Event type**: `Pull request created`
   - **Repository**: `Any repository` (or select specific ones)
   - **Branch**: `Any branch` (or specify branches)
   - **Pull request type**: `Any`
   - Click **"Next"**

   **Action Configuration:**
   - **URL**: 
     ```
     https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review
     ```
   - **HTTP headers**: Leave empty
   - **Resource details to send**: `All`
   - **Messages to send**: `All`
   - **Detailed messages to send**: `All`

3. **Click "Test"** to verify the webhook connection
   - This should return a success message
   - If it fails, check your Function App CORS settings

4. **Click "Finish"** to save the subscription

### **Step 3.6: Optional - Add More Events**

You may also want to add webhooks for:
- `Pull request updated` - For when PR is modified
- `Pull request merge completed` - For post-merge analysis

---

## 🧪 **Phase 3: End-to-End Testing with Real PR**

### **Step 3.7: Create Test Repository** (if needed)

1. **Create a new repository** in your Azure DevOps project:
   - Go to **"Repos"** → **"New repository"**
   - Name: `ai-reviewer-test`
   - Initialize with README

### **Step 3.8: Create Test Files**

Create some sample files that will trigger meaningful AI analysis:

**File 1: `src/user-service.js`**
```javascript
function validateUser(user) {
    // Missing null checks - AI should catch this
    return user.email.includes('@') && user.password.length > 6;
}

function processPayment(amount, cardNumber) {
    // Security issue - storing sensitive data
    console.log('Processing payment for:', cardNumber);
    
    // Missing validation
    if (amount > 0) {
        return { success: true, transactionId: Math.random() };
    }
    return { success: false };
}

// Good function - AI should approve
function calculateDiscount(orderValue, customerType) {
    const discountRates = {
        'premium': 0.15,
        'standard': 0.05,
        'new': 0.10
    };
    
    return orderValue * (discountRates[customerType] || 0);
}
```

**File 2: `src/database.js`**
```javascript
function getUserById(id) {
    // SQL injection vulnerability - AI should flag this
    const query = `SELECT * FROM users WHERE id = ${id}`;
    return database.query(query);
}

function createUser(userData) {
    // Missing input validation
    const user = {
        name: userData.name,
        email: userData.email,
        createdAt: new Date()
    };
    
    return database.insert('users', user);
}
```

### **Step 3.9: Create Feature Branch and PR**

1. **Create a new branch**:
   ```bash
   git checkout -b feature/add-user-validation
   ```

2. **Add the test files** above to your repository

3. **Commit the changes**:
   ```bash
   git add .
   git commit -m "Add user validation and payment processing functions"
   git push origin feature/add-user-validation
   ```

4. **Create Pull Request**:
   - Go to **"Repos"** → **"Pull requests"**
   - Click **"New pull request"**
   - **Source branch**: `feature/add-user-validation`
   - **Target branch**: `main`
   - **Title**: `"Feature: Add user validation and payment processing"`
   - **Description**: 
     ```
     This PR adds:
     - User validation functions
     - Payment processing logic
     - Database access methods
     
     Please review for security and best practices.
     ```
   - Click **"Create"**

### **Step 3.10: Monitor the Integration**

1. **Watch for webhook trigger**:
   - Check Azure Portal → Function App → Monitor → Application Insights
   - Look for incoming HTTP requests to the webhook endpoint

2. **Check PR for AI comments**:
   - Return to your PR in Azure DevOps
   - Wait 30-60 seconds for processing
   - Look for automated comments from the AI reviewer
   - Comments should appear in the "Overview" tab

3. **Expected AI Analysis**:
   The AI should identify issues like:
   - Missing null checks in `validateUser`
   - Security vulnerability in payment logging
   - SQL injection risk in `getUserById`
   - Missing input validation in `createUser`
   - Positive feedback for the `calculateDiscount` function

---

## 🔍 **Phase 4: Verify and Debug**

### **Step 3.11: Check Function Logs**

1. **Go to Azure Portal**
2. **Navigate to your Function App**
3. **Monitor → Application Insights → Live metrics**
4. **Look for**:
   - Incoming HTTP requests
   - Successful responses (200)
   - Any errors or exceptions

### **Step 3.12: Debug Common Issues**

**If no comments appear:**

1. **Check webhook delivery**:
   - Azure DevOps → Project Settings → Service hooks
   - Find your webhook and check "Recent deliveries"
   - Look for successful (200) responses

2. **Check Function execution**:
   - Azure Portal → Function App → Functions → webhook → Monitor
   - Look for recent executions and their status

3. **Check CORS settings**:
   - Function App → CORS
   - Ensure `https://dev.azure.com` is in allowed origins

**If webhook fails:**

1. **Verify Function URL** is correct and accessible
2. **Check authentication** - Function should be publicly accessible
3. **Test manually** with Postman or similar tool

---

## 🎉 **Success Criteria**

You'll know everything is working when:

✅ **Extension installs without errors**
✅ **Service hook tests successfully**
✅ **PR creation triggers webhook** (visible in logs)
✅ **Function processes webhook** (200 response)
✅ **AI comments appear in PR** within 1-2 minutes
✅ **Comments are relevant and helpful**

---

## 📊 **Next Steps After Successful Test**

1. **Configure for all repositories** in your organization
2. **Customize AI prompts** for your team's coding standards
3. **Set up monitoring alerts** for function failures
4. **Train your team** on the new AI review process
5. **Gather feedback** and iterate on the prompts

---

## 🆘 **Still Having Issues?**

If you encounter problems:

1. **Check our health endpoint**: https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/health
2. **Review Application Insights** for detailed error logs
3. **Test webhook manually** using the test payload
4. **Verify Azure DevOps permissions** for service hooks
5. **Check CORS configuration** in Function App

**Your backend is confirmed working! 🚀 The main steps now are installing the extension and configuring the service hook.**
