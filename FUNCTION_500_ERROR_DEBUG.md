# 🔍 **Critical Issue Found: Function Getting 500 Errors**

## ❌ **Problem Identified**

Your function app is running (health check ✅) but the webhook endpoint is returning **500 Internal Server Error**.

## 📊 **Run This Query in Application Insights**

**Check for any function execution and errors:**

```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(2h)
| project timestamp, severityLevel, message
| order by timestamp desc
| take 50
```

**Look for error messages, especially:**
- Authentication errors
- Missing environment variables
- Azure DevOps API errors
- TypeScript compilation errors

---

## 🚨 **Most Likely Causes of 500 Error**

### **1. Environment Variable Issues**
- PAT token format incorrect
- Missing required variables

### **2. Azure DevOps API Authentication**
- Invalid PAT token
- Wrong permissions
- Organization URL format issues

### **3. Function Code Issues**
- TypeScript compilation errors
- Missing dependencies
- API call failures

---

## 🔧 **Quick Fixes to Try**

### **Fix 1: Check Function Logs**
```kusto
exceptions
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(2h)
| project timestamp, outerMessage, innerException
| order by timestamp desc
```

### **Fix 2: Check Request Logs**
```kusto
requests
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(2h)
| where resultCode >= 400
| project timestamp, url, resultCode, duration
| order by timestamp desc
```

### **Fix 3: Validate PAT Token**
Check your PAT token:
1. **Not expired**
2. **Correct organization scope**
3. **Has Code (read/write) permissions**

---

## 🎯 **Action Plan**

1. **Run the queries above** in Application Insights
2. **Share the error messages** you find
3. **Check PAT token validity** in Azure DevOps
4. **Verify service hook configuration** 

**The function is running but failing when processing webhooks. The logs will tell us exactly why!** 🔍

---

## 📱 **Quick Test Commands**

After checking logs, test service hook:

```powershell
# Test if service hook can reach function
# (This should work even if function has errors)
curl -X POST https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review -H "Content-Type: application/json" -d "{\"test\":\"data\"}"
```

**Let's find the exact error in Application Insights first!** 🚀
