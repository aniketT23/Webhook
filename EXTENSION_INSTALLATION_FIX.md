# 🚨 Extension Installation Issue - SOLUTION

## 🎯 **The Problem**
Your extension shows as "Private (not shared)" with 0 installs, which means:
1. **Extension is uploaded** but **not installed** in your organization
2. **Service hooks won't work** without proper extension installation
3. **No AI comments** because the extension isn't active

## ✅ **SOLUTION: Install Extension in Organization**

### **Step 1: Share Extension to Organization**

1. **Go to Visual Studio Marketplace**:
   ```
   https://marketplace.visualstudio.com/manage
   ```

2. **Sign in** with your Azure DevOps account

3. **Find your extension**: `AI PR Reviewer AT`

4. **Click "Share"** or **"Manage"**

5. **Add your organization**:
   - Click **"Share with specific accounts or organizations"**
   - Enter your **Azure DevOps organization name**
   - Click **"Add"**

### **Step 2: Install in Azure DevOps Organization**

1. **Go to Azure DevOps Organization**:
   ```
   https://dev.azure.com/[YourOrganization]
   ```

2. **Organization Settings** → **Extensions**

3. **Browse Marketplace** or **Shared** tab

4. **Find "AI PR Reviewer AT"** → **Install**

5. **Confirm installation** for your organization

---

## 🔧 **Alternative: Direct Upload Method**

If sharing doesn't work, try direct upload:

1. **Delete current extension** from marketplace (if needed)

2. **Re-upload directly to organization**:
   - Azure DevOps → Organization Settings → Extensions
   - **Upload new extension**
   - Select: `AniketTiwari.ai-pr-reviewer-at-1.0.0.vsix`
   - **Install immediately**

---

## 🧪 **Test Service Hook After Installation**

Once extension is properly installed:

### **Verify Service Hook Configuration**

1. **Project Settings** → **Service hooks**
2. **Check your webhook subscription**:
   - **Event**: Pull request created ✅
   - **URL**: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review` ✅
   - **Status**: Active ✅

3. **Test the webhook**:
   - Click **"Test"** on your service hook
   - Should return **200 OK**

### **Manual Test of Function**

Let's verify your function is still working:

```powershell
# Test health endpoint
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/health"

# Test webhook endpoint with JSON payload
$payload = Get-Content "test-payload.json" -Raw
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review" -Method POST -Body $payload -ContentType "application/json"
```

---

## 🔍 **Debug Service Hook Issues**

### **Check Service Hook Delivery**

1. **Project Settings** → **Service hooks**
2. **Your webhook** → **History** or **Recent deliveries**
3. **Look for**:
   - ✅ **200 responses**: Webhook working
   - ❌ **4xx/5xx errors**: Configuration issue
   - ❌ **No deliveries**: Event not triggering

### **Common Service Hook Problems**

**Problem**: No webhook triggered when PR created
- **Solution**: Check event filters (repository, branch)
- **Check**: Service hook is **Active** (not disabled)

**Problem**: Webhook returns 404/500 errors
- **Solution**: Verify Function URL is correct
- **Check**: Function is running (test health endpoint)

**Problem**: CORS errors
- **Solution**: Add Azure DevOps domains to Function CORS:
  ```
  https://dev.azure.com
  https://*.visualstudio.com
  ```

---

## 📋 **Step-by-Step Fix Checklist**

1. ✅ **Share extension** to your organization (marketplace)
2. ✅ **Install extension** in Azure DevOps organization  
3. ✅ **Verify extension** shows in installed list (not private)
4. ✅ **Test service hook** manually (should return 200)
5. ✅ **Create new PR** to test end-to-end
6. ✅ **Check webhook deliveries** in service hook history
7. ✅ **Monitor Function logs** in Azure Portal

---

## 🚀 **Quick Verification Commands**

Run these to verify your setup:

```powershell
# 1. Test Function health
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/health"

# 2. Test webhook with sample data  
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review" -Method POST -ContentType "application/json" -InFile "test-payload.json"
```

Both should return **200 OK** responses.

---

## ✅ **Success Indicators**

Extension working correctly when:
- ✅ Extension shows as **"Installed"** (not private)
- ✅ Service hook test returns **200 OK**
- ✅ Function health check works
- ✅ Webhook manual test works
- ✅ PR creation triggers webhook delivery
- ✅ AI comments appear in PR

**The main issue is extension installation - fix that first, then test! 🎯**
