# 🚨 Function Not Being Triggered - Service Hook Issue

## 🎯 **Issue Analysis**

The Application Insights query shows **"No results found"** which means:
- ❌ Your function is **NOT being triggered** at all
- ❌ The service hook is **NOT calling** your function
- ✅ PAT token is probably fine, but function never runs

## 🔍 **Step-by-Step Debug Process**

### **Step 1: Check if Function App is Running**
Run this broader query first:

```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(2h)
| project timestamp, severityLevel, message
| order by timestamp desc
| take 50
```

**Expected**: Should show health checks, function starts, etc.

---

### **Step 2: Check Service Hook Configuration**

Go to your Azure DevOps organization:

1. **Project Settings** → **Service hooks**
2. **Find your AI PR Reviewer webhook**
3. **Verify these exact settings**:
   - **Event**: `Pull request created` ✅
   - **URL**: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review` ✅
   - **Status**: Active ✅

4. **Click "Test"** button
   - Should return **200 OK**
   - If error, note the exact error message

---

### **Step 3: Manual Function Test**

Test your function directly:

```powershell
# Test health endpoint first
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/health"

# Test webhook endpoint with minimal payload
$payload = '{"eventType":"git.pullrequest.created","resource":{"pullRequestId":1,"title":"Test","repository":{"id":"test"}}}'
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review" -Method POST -ContentType "application/json" -Body $payload
```

---

### **Step 4: Check Service Hook History**

In Azure DevOps:
1. **Service hooks** → **Your webhook** → **History** tab
2. **Look for recent deliveries** when you created PRs
3. **Check delivery status**:
   - ✅ **200**: Delivered successfully
   - ❌ **4xx/5xx**: Error (note the error)
   - ❌ **No entries**: Hook not triggering

---

## 🚨 **Most Likely Issues**

### **Issue 1: Service Hook Not Created**
**Symptoms**: No service hook visible in Project Settings
**Fix**: 
1. Install extension in your organization
2. Configure service hook manually
3. Use exact webhook URL

### **Issue 2: Wrong Organization/Project**
**Symptoms**: Service hook exists but never triggers
**Fix**: 
- Ensure extension installed in **same organization** where you create PRs
- Check you're creating PRs in **correct project**

### **Issue 3: Service Hook URL Wrong**
**Symptoms**: Service hook shows delivery errors
**Fix**: 
- URL must be exactly: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review`
- No extra spaces, no HTTP (must be HTTPS)

### **Issue 4: Function App Stopped**
**Symptoms**: All requests fail
**Fix**: 
- Azure Portal → Function App → **Overview** → **Start** if stopped

---

## 🔧 **Quick Fixes to Try**

### **Fix 1: Recreate Service Hook**

1. **Delete existing service hook** (if any)
2. **Project Settings** → **Service hooks** → **Create subscription**
3. **Select**: Azure DevOps Services → Web Hooks
4. **Event**: Pull request created
5. **URL**: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review`
6. **Test** the webhook (should return 200)

### **Fix 2: Check Function App Status**

```powershell
# Check if function app is running
az functionapp show --name func-ai-pr-reviewer-dev --resource-group rg-ai-pr-reviewer-dev --query "state"
```

### **Fix 3: Enable Detailed Logging**

```powershell
# Enable Application Insights logging
az monitor app-insights component update --app func-ai-pr-reviewer-dev --resource-group rg-ai-pr-reviewer-dev --retention-time 90
```

---

## 📋 **Debug Checklist**

1. [ ] **Function health check** returns 200 OK
2. [ ] **Manual webhook test** works (returns 200/500, not timeout)
3. [ ] **Service hook configured** with exact URL
4. [ ] **Service hook test** returns 200 OK
5. [ ] **Extension installed** in correct organization
6. [ ] **PRs created** in same organization/project
7. [ ] **Service hook history** shows delivery attempts

---

## 🎯 **Next Steps**

1. **Run the broader query** (Step 1) to see if function runs at all
2. **Test service hook** manually in Azure DevOps
3. **Check service hook history** for delivery attempts
4. **Share results** of these tests

**The issue is likely that the service hook isn't configured correctly or isn't calling your function. Let's verify each step!** 🔍
