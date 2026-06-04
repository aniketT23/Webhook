# 🔍 Application Insights - Finding AI Analysis Logs

## 🎯 **Step-by-Step Guide to Check AI Analysis Logs**

### **Step 1: Access Application Insights**

1. **Go to Azure Portal**: https://portal.azure.com
2. **Search for your Function App**: `func-ai-pr-reviewer-dev`
3. **Click on your Function App**
4. **Left sidebar** → **Application Insights** → **Logs**

**OR**

1. **Search directly for Application Insights**: `appi-ai-pr-reviewer-dev`
2. **Click on the Application Insights resource**
3. **Left sidebar** → **Logs**

### **Step 2: Run Log Queries**

**Copy and paste these queries into the Application Insights Logs interface:**

#### **Query 1: All Function Logs (Recent)**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| order by timestamp desc
| take 50
```

#### **Query 2: AI Analysis Specific Logs**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where message contains "AI analysis" or message contains "review" or message contains "analysis"
| order by timestamp desc
| take 20
```

#### **Query 3: Webhook Processing Logs**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where message contains "webhook" or message contains "PR" or message contains "received"
| order by timestamp desc
| take 20
```

#### **Query 4: Error Logs (if any)**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where severityLevel >= 2
| order by timestamp desc
| take 20
```

#### **Query 5: HTTP Requests (Service Hook Calls)**
```kusto
requests
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where url contains "webhook"
| order by timestamp desc
| take 20
```

### **Step 3: What to Look For**

**Expected Log Messages:**
- ✅ `"Webhook received from Azure DevOps"`
- ✅ `"Processing PR data"`
- ✅ `"AI analysis completed"`
- ✅ `"PR review completed successfully"`
- ✅ Mock AI analysis results with security findings

**Sample Expected Output:**
```
[INFO] Webhook received from Azure DevOps
[INFO] Processing PR: Test AI Code Review - Payment Processing
[INFO] AI analysis started for PR #123
[INFO] AI analysis completed with 3 findings
[INFO] Analysis: SQL injection vulnerability detected in getUserById function
[INFO] Analysis: Security risk - credit card logging in processPayment
[INFO] Analysis: Missing input validation across functions
[INFO] PR review completed successfully (TEST MODE)
```

---

## 📊 **Alternative: Live Metrics View**

### **Real-Time Monitoring**

1. **Application Insights** → **Live metrics**
2. **Create a test PR** while watching this screen
3. **See real-time** function executions and logs

---

## 🧪 **Test to Generate New Logs**

If you don't see recent logs, create a test PR to generate new ones:

1. **Create test branch**:
   ```bash
   git checkout -b feature/test-logs
   ```

2. **Add test file `vulnerable-code.js`**:
   ```javascript
   function insecureLogin(username, password) {
       // This should trigger AI analysis
       const query = `SELECT * FROM users WHERE user='${username}' AND pass='${password}'`;
       return db.query(query);
   }
   ```

3. **Commit and create PR**:
   ```bash
   git add vulnerable-code.js
   git commit -m "Add vulnerable login function for AI testing"
   git push origin feature/test-logs
   ```

4. **Create PR** and immediately check Application Insights

---

## 🔍 **Troubleshooting Queries**

### **If No Logs Appear:**

#### **Check Function Executions**
```kusto
requests
| where cloud_RoleName contains "func-ai-pr-reviewer"
| summarize count() by bin(timestamp, 1h)
| order by timestamp desc
```

#### **Check for Any Activity**
```kusto
traces
| where timestamp > ago(24h)
| where cloud_RoleName contains "func"
| summarize count() by cloud_RoleName
```

#### **Check Dependencies (External Calls)**
```kusto
dependencies
| where cloud_RoleName contains "func-ai-pr-reviewer"
| order by timestamp desc
| take 20
```

---

## 📋 **Quick Diagnostic Steps**

### **Step A: Verify Function is Running**
```kusto
// Check if Function App is healthy
requests
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where url contains "health"
| order by timestamp desc
| take 5
```

### **Step B: Check Service Hook Deliveries**
```kusto
// Look for webhook calls
requests
| where cloud_RoleName contains "func-ai-pr-reviewer" 
| where url contains "webhook"
| project timestamp, resultCode, duration, url
| order by timestamp desc
```

### **Step C: Find AI Processing Results**
```kusto
// Look for AI analysis outputs
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where message contains "analysis" or message contains "findings" or message contains "security"
| project timestamp, severityLevel, message
| order by timestamp desc
```

---

## 🎯 **Expected Results Timeline**

After creating a PR, you should see logs in this order:

1. **0-5 seconds**: HTTP request to webhook endpoint
2. **5-10 seconds**: "Webhook received" message
3. **10-20 seconds**: "Processing PR data" message  
4. **20-30 seconds**: "AI analysis completed" message
5. **30-40 seconds**: AI findings and recommendations

---

## 💡 **Pro Tips**

1. **Time Range**: Set to "Last 30 minutes" or "Last hour" for recent tests
2. **Auto-refresh**: Enable auto-refresh to see real-time updates
3. **Bookmark queries**: Save useful queries for quick access
4. **Export results**: Use "Export" to CSV if you need to share findings

---

## 🚀 **Quick Action**

**Start here**: Run **Query 1** first to see all recent logs, then use **Query 2** to focus on AI analysis results.

If you see webhook calls but no AI analysis, that indicates the Function is receiving requests but the AI processing might have issues.

**Need help with specific error messages? Share what you see in the logs! 🔍**
