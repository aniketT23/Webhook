# 🧪 Testing Without Extension - Complete Guide

## ✅ **YES, You Can Test Without Extension!**

Your service hook will work independently and trigger your Azure Function. You just won't see automated comments in PRs, but you can see the AI analysis in the Function logs.

---

## 🚀 **Step-by-Step Testing Process**

### **Step 1: Verify Service Hook Setup**

1. **Go to Project Settings** → **Service hooks**
2. **Find your webhook subscription**
3. **Verify configuration**:
   - Event: `Pull request created` ✅
   - URL: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review` ✅
   - Status: Active ✅

4. **Test the webhook**:
   - Click **"Test"** button
   - Should return **200 OK** ✅

### **Step 2: Create Test Pull Request**

Create a test PR with intentional issues for AI to catch:

1. **Create new branch**:
   ```bash
   git checkout -b feature/test-ai-without-extension
   ```

2. **Create file `security-test.js`** with this problematic code:
   ```javascript
   // File: security-test.js
   function authenticateUser(username, password) {
       // SQL injection vulnerability - AI should flag this
       const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
       return database.query(query);
   }

   function processPayment(cardData) {
       // Security issue - logging sensitive data
       console.log('Processing payment for card:', cardData.number);
       
       // Missing validation - AI should catch this
       if (cardData.amount) {
           return { success: true, id: Math.random() };
       }
   }

   function handleFileUpload(file) {
       // Path traversal vulnerability
       const path = './uploads/' + file.name;
       fs.writeFileSync(path, file.content);
   }
   ```

3. **Commit and push**:
   ```bash
   git add security-test.js
   git commit -m "Add security test functions with vulnerabilities"
   git push origin feature/test-ai-without-extension
   ```

4. **Create Pull Request**:
   - **Title**: "Security Test - Multiple Vulnerabilities"
   - **Description**: "Testing AI reviewer with SQL injection, data logging, and path traversal issues"

### **Step 3: Monitor Function Execution**

**Immediately after creating the PR:**

1. **Open Azure Portal** → **Your Function App**
2. **Go to Monitor** → **Application Insights** → **Live metrics**
3. **Watch for incoming HTTP requests**

### **Step 4: Check Service Hook Delivery**

1. **Back in Azure DevOps** → **Project Settings** → **Service hooks**
2. **Find your webhook** → **Click on it**
3. **Check "History" or "Recent deliveries"**
4. **Look for**:
   - ✅ **200 response**: Webhook delivered successfully
   - ❌ **4xx/5xx errors**: Configuration issue

### **Step 5: View AI Analysis Results**

**Option A: Application Insights (Detailed)**
1. **Azure Portal** → **Function App** → **Application Insights**
2. **Logs** → **Run this query**:
   ```kusto
   traces
   | where cloud_RoleName contains "func-ai-pr-reviewer"
   | where message contains "AI analysis" or message contains "PR review"
   | order by timestamp desc
   | take 10
   ```

**Option B: Function Monitor (Simple)**
1. **Function App** → **Functions** → **webhook** → **Monitor**
2. **Look at recent executions**
3. **Click on latest execution** to see logs

---

## 📊 **What You Should See**

### **Successful Test Results**:

1. **Service Hook History**:
   - ✅ Delivery status: 200 OK
   - ✅ Response time: < 30 seconds
   - ✅ Payload sent successfully

2. **Function Logs**:
   - ✅ "Webhook received" message
   - ✅ "Processing PR data" 
   - ✅ "AI analysis completed"
   - ✅ Mock AI feedback about your test code

3. **Expected AI Analysis** (in logs):
   ```
   AI Analysis Results:
   - SQL Injection vulnerability in authenticateUser function
   - Security risk: Credit card data logging in processPayment
   - Path traversal vulnerability in handleFileUpload
   - Missing input validation across functions
   - Recommendations for secure coding practices
   ```

### **What You WON'T See** (without extension):
- ❌ Automated comments in the PR
- ❌ AI feedback visible in Azure DevOps UI

---

## 🔍 **Debugging Commands**

Run these to verify everything is working:

```powershell
# Test Function health
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/health"

# Manual webhook test
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review" -Method POST -ContentType "application/json" -InFile "test-payload.json"
```

Both should return **200 OK**.

---

## ✅ **Success Criteria (Without Extension)**

You'll know it's working when:
- ✅ **Service hook test** returns 200 OK
- ✅ **PR creation triggers** webhook delivery
- ✅ **Function receives** and processes webhook
- ✅ **AI analysis appears** in Function logs
- ✅ **Analysis identifies** security issues in test code

---

## 🎯 **What This Proves**

**Working Without Extension:**
- ✅ **Backend integration**: Service hook → Function → AI analysis
- ✅ **Core functionality**: AI processes code and generates insights
- ✅ **Infrastructure**: Everything deployed and configured correctly

**Missing Without Extension:**
- ❌ **UI integration**: Comments don't appear in PR
- ❌ **User experience**: Manual log checking required

---

## 📋 **Quick Test Checklist**

1. **Create problematic test code** ✅
2. **Push to branch and create PR** ✅  
3. **Check service hook delivers** (200 response) ✅
4. **Verify Function execution** (Application Insights) ✅
5. **Review AI analysis** (Function logs) ✅

**If all steps pass, your system is working perfectly! The extension just adds the final UI piece.** 🚀

---

## 🎉 **Bottom Line**

**You can absolutely test and validate your entire AI PR review system without the extension installed!** 

The only difference is you'll see the AI analysis in Azure Function logs instead of as automated PR comments. This proves your core functionality works and is ready for full deployment once the extension is installed.

**Go ahead and test it now! 🧪**
