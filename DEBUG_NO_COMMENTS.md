# 🔍 Debug: Why No PR Comments?

Let's systematically debug why your AI PR Reviewer isn't posting comments.

## 🎯 **Step 1: Check if Function is Being Triggered**

Run this query in Application Insights to see if your function is receiving webhooks:

```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(2h)
| where message contains "webhook triggered" or message contains "Event Type"
| project timestamp, severityLevel, message
| order by timestamp desc
| take 10
```

**Expected Result:** You should see "🚀 AI PR Reviewer webhook triggered" messages

---

## 🎯 **Step 2: Check Service Hook Configuration**

### **Verify Service Hook Setup:**
1. **Azure DevOps** → **Project Settings** → **Service hooks**
2. **Find your webhook** → **Click to edit**
3. **Verify these settings:**
   - **Event**: `Pull request created` ✅
   - **URL**: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review` ✅
   - **Status**: Active ✅

### **Test Service Hook:**
Click **"Test"** button on your service hook
- ✅ **200 OK**: Service hook is working
- ❌ **Error**: URL or configuration issue

---

## 🎯 **Step 3: Check PAT Token Configuration**

Run this query to check for PAT token issues:

```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(2h)
| where message contains "PAT" or message contains "token" or message contains "Configuration error"
| project timestamp, severityLevel, message
| order by timestamp desc
| take 5
```

**If you see "PAT token not configured":**
1. **Azure Portal** → `func-ai-pr-reviewer-dev`
2. **Configuration** → **Application settings**
3. **Add**: Name: `AZURE_DEVOPS_PAT`, Value: `your_pat_token`
4. **Save** and **Restart** function app

---

## 🎯 **Step 4: Check for Function Errors**

```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(2h)
| where severityLevel >= 2  // Warnings and errors
| project timestamp, severityLevel, message
| order by timestamp desc
| take 10
```

**Common Issues:**
- Authentication errors (401/403)
- Missing repository/PR information
- API connection failures

---

## 🎯 **Step 5: Check PR Information Extraction**

```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(2h)
| where message contains "PR Details" or message contains "pullRequestId"
| project timestamp, message
| order by timestamp desc
| take 5
```

**Expected:** Should show pullRequestId, repositoryId, organizationUrl

---

## 🎯 **Step 6: Manual Test**

Let's test the function directly with a real payload:

```powershell
# Replace with your actual organization and project details
$payload = @{
    eventType = "git.pullrequest.created"
    resource = @{
        pullRequestId = 1
        title = "Test PR for AI Review"
        repository = @{
            id = "your-repo-guid-here"
            name = "your-repo-name"
            project = @{
                id = "your-project-guid-here"
                name = "your-project-name"
            }
            remoteUrl = "https://dev.azure.com/your-org/your-project/_git/your-repo"
        }
    }
} | ConvertTo-Json -Depth 5

# Test the function directly
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review" -Method POST -ContentType "application/json" -Body $payload
```

---

## 🎯 **Step 7: Check Comment Posting**

```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(2h)
| where message contains "Posting AI comment" or message contains "Comment posted successfully" or message contains "Thread ID"
| project timestamp, message
| order by timestamp desc
| take 5
```

**Expected:** "💬 Posting AI comment to PR..." and "✅ Comment posted successfully!"

---

## 🚨 **Most Common Issues & Fixes**

### **Issue 1: Service Hook Not Configured**
**Symptoms:** No function triggers in logs
**Fix:** Set up service hook in Azure DevOps project settings

### **Issue 2: PAT Token Missing**
**Symptoms:** "PAT token not configured" in logs
**Fix:** Add AZURE_DEVOPS_PAT to Function App settings

### **Issue 3: Wrong Organization URL**
**Symptoms:** Authentication errors, can't find repository
**Fix:** Ensure PAT token is for the correct organization

### **Issue 4: Insufficient PAT Permissions**
**Symptoms:** 403 Forbidden errors when posting comments
**Fix:** PAT needs "Code (write)" permissions

### **Issue 5: Repository/Project IDs Not Found**
**Symptoms:** "Missing required PR information" errors
**Fix:** Service hook payload doesn't contain required fields

---

## 🔧 **Quick Fix Commands**

### **Rebuild and Deploy Function:**
```powershell
cd backend
npm run build
func azure functionapp publish func-ai-pr-reviewer-dev
```

### **Check Function App Settings:**
```powershell
# List all settings (look for AZURE_DEVOPS_PAT)
az functionapp config appsettings list --name func-ai-pr-reviewer-dev --resource-group rg-ai-pr-reviewer-dev
```

### **Set PAT Token if Missing:**
```powershell
az functionapp config appsettings set --name func-ai-pr-reviewer-dev --resource-group rg-ai-pr-reviewer-dev --settings AZURE_DEVOPS_PAT="your_pat_token_here"
```

---

## 📋 **Debug Checklist**

Run through these queries in order and let me know what you find:

1. [ ] Function receiving webhooks? (Step 1 query)
2. [ ] Service hook configured correctly? (Step 2 verification)
3. [ ] PAT token configured? (Step 3 query)
4. [ ] Any function errors? (Step 4 query)
5. [ ] PR information being extracted? (Step 5 query)
6. [ ] Comments being posted? (Step 7 query)

**Share the results of these queries and I'll help you identify the exact issue!** 🔍
