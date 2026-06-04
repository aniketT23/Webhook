# 🤖 Finding AI Code Comments in Application Insights

## 🎯 **Specific Queries to See AI Code Analysis**

### **Query 1: AI Analysis Results & Comments**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where message contains "analysis" or message contains "comment" or message contains "feedback"
| project timestamp, severityLevel, message
| order by timestamp desc
| take 20
```

### **Query 2: Detailed AI Findings**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where message contains "vulnerability" or message contains "security" or message contains "SQL" or message contains "injection"
| project timestamp, message
| order by timestamp desc
| take 15
```

### **Query 3: Full AI Response (Most Detailed)**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where message contains "overallAssessment" or message contains "suggestions" or message contains "recommendations"
| project timestamp, message
| order by timestamp desc
| take 10
```

### **Query 4: Mock AI Analysis Output**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where message contains "TEST MODE" or message contains "mock" or message contains "analysis"
| extend parsed = parse_json(tostring(message))
| project timestamp, message
| order by timestamp desc
| take 10
```

### **Query 5: All Function Responses (Including AI Output)**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where message contains "{" and message contains "}"  // JSON responses
| project timestamp, message
| order by timestamp desc
| take 10
```

---

## 📊 **What AI Comments You Should See**

Based on your current Function code, you should see **mock AI analysis** like this:

### **Expected AI Analysis Output:**
```json
{
  "success": true,
  "message": "PR review completed successfully (TEST MODE)",
  "analysis": {
    "overallAssessment": "Analyzed PR \"Your PR Title\" - The code changes look good overall with some minor suggestions for improvement.",
    "codeQuality": "Good",
    "securityRisks": "Low",
    "suggestions": [
      "Consider adding input validation for user inputs",
      "Add error handling for database operations", 
      "Consider using prepared statements to prevent SQL injection",
      "Add logging for debugging purposes"
    ],
    "detailedFindings": [
      {
        "type": "suggestion",
        "severity": "medium",
        "message": "Function lacks input validation",
        "line": 0,
        "file": "example.js"
      }
    ]
  }
}
```

### **Specific AI Comments to Look For:**
- ✅ **Overall Assessment**: General code quality evaluation
- ✅ **Security Analysis**: Risk level and security findings
- ✅ **Code Suggestions**: Specific improvement recommendations
- ✅ **Detailed Findings**: Line-by-line code issues

---

## 🔍 **Step-by-Step: Finding Your AI Comments**

### **Step 1: Generate Fresh AI Analysis**
First, let's create a new webhook call to generate fresh logs:

```powershell
# Test webhook to generate AI analysis
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review" -Method POST -ContentType "application/json" -InFile "test-payload.json"
```

### **Step 2: Access Application Insights**
1. **Azure Portal** → `func-ai-pr-reviewer-dev`
2. **Application Insights** → **Logs**
3. **Set time range** to "Last 30 minutes"

### **Step 3: Run AI-Specific Query**
**🎯 For your specific PR "Feature: Add user validation and payment processing":**

```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(30m)
| where message contains "Feature: Add user validation and payment processing"
| project timestamp, severityLevel, message
| order by timestamp desc
```

**🔍 Alternative query to see all recent AI analysis:**

```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(30m)
| where message contains "analysis" or message contains "suggestions" or message contains "TEST MODE"
| project timestamp, severityLevel, message
| order by timestamp desc
```

### **Step 4: Look for JSON Response**
Your AI analysis will be in a JSON format. Look for messages containing:
- `"overallAssessment"`
- `"suggestions"`
- `"securityRisks"`
- `"detailedFindings"`

---

## 🧪 **Test to Generate Specific AI Comments**

### **Create Test PR with Security Issues**
To see more detailed AI analysis, create a PR with this code:

```javascript
// vulnerable-test.js
function loginUser(username, password) {
    // SQL injection - AI should flag this
    const query = `SELECT * FROM users WHERE name='${username}' AND pass='${password}'`;
    return database.execute(query);
}

function processCard(cardNumber, cvv) {
    // Security issue - AI should flag this
    console.log(`Processing card: ${cardNumber}, CVV: ${cvv}`);
    return { status: 'processed' };
}

function uploadFile(filename, content) {
    // Path traversal - AI should flag this  
    const path = `./uploads/${filename}`;
    fs.writeFileSync(path, content);
}
```

**This should generate AI comments about:**
- SQL injection vulnerability in `loginUser`
- Security risk of logging sensitive data in `processCard`
- Path traversal vulnerability in `uploadFile`

---

## 📋 **Quick Debug Checklist**

### **If you don't see AI comments:**

1. **Check Function executed**:
   ```kusto
   requests
   | where cloud_RoleName contains "func-ai-pr-reviewer"
   | where url contains "webhook"
   | order by timestamp desc
   | take 5
   ```

2. **Check for any errors**:
   ```kusto
   traces
   | where cloud_RoleName contains "func-ai-pr-reviewer"
   | where severityLevel >= 2  // Warnings and errors
   | order by timestamp desc
   | take 10
   ```

3. **Check raw function output**:
   ```kusto
   traces
   | where cloud_RoleName contains "func-ai-pr-reviewer"
   | where timestamp > ago(30m)
   | project timestamp, message
   | order by timestamp desc
   | take 20
   ```

---

## 🎯 **What You're Looking For**

**In the logs, you should find:**
1. **HTTP Request**: Webhook received
2. **Processing Message**: "Processing PR data"
3. **AI Analysis**: JSON with suggestions and findings
4. **Success Message**: "PR review completed successfully"

**The AI comments will be in the JSON response under:**
- `analysis.suggestions[]` - List of code improvement suggestions
- `analysis.detailedFindings[]` - Specific code issues
- `analysis.overallAssessment` - General code review summary

**Run the queries above and let me know what AI analysis you see! 🤖**
