# 🔐 Extension Installation - Admin Permission Required

## 🎯 **Current Status**
- ✅ **Extension Shared**: `AI PR Reviewer AT` is shared with your organization
- ✅ **Azure Function**: Working perfectly (tested and confirmed)
- ❌ **Installation Blocked**: Need admin permissions to install organization extensions
- ⏳ **Next Step**: Get admin to install OR use alternative approach

---

## 🚀 **Option 1: Get Admin to Install (Recommended)**

### **Steps for Organization Admin**

Share these instructions with your Azure DevOps organization administrator:

1. **Go to Azure DevOps Organization Settings**:
   ```
   https://dev.azure.com/euromonitor/_settings/extensions
   ```

2. **Navigate to Extensions** → **Shared** tab

3. **Find "AI PR Reviewer AT"** by Aniket Tiwari

4. **Click "Install"** → **Select organization: euromonitor**

5. **Confirm installation**

### **What Admin Will See**
- Extension requires **Code (read and write)** permissions
- **Private extension** (not public marketplace)
- **Publisher**: Aniket Tiwari
- **Description**: Automatically review pull requests using Azure OpenAI

---

## 🔧 **Option 2: Alternative - Direct Service Hook (No Extension)**

**Since your Azure Function works perfectly, you can bypass the extension entirely:**

### **Direct Integration Steps**

1. **Keep your service hook** exactly as configured:
   - **URL**: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review`
   - **Event**: Pull request created
   - **Status**: Should be working already!

2. **Test without extension**:
   - Create a test PR
   - Service hook will trigger your Function
   - AI analysis will be processed
   - **Note**: Comments won't appear in PR automatically

3. **Check Function logs** for processing:
   - Azure Portal → Function App → Monitor
   - Look for webhook deliveries and AI analysis

### **Why This Works**
- ✅ **Service hooks don't require extensions** - they work independently
- ✅ **Your Function processes webhooks** regardless of extension
- ✅ **AI analysis still happens** and gets logged
- ❌ **Comments won't auto-post** to PR (extension handles that part)

---

## 🧪 **Test Current Setup**

Let's verify your service hook is working:

### **Step 1: Check Service Hook Status**

1. **Project Settings** → **Service hooks**
2. **Find your webhook subscription**
3. **Status should be**: Active ✅
4. **Click "Test"** → Should return 200 OK

### **Step 2: Create Test PR**

1. **Create a new branch** with test code:
   ```javascript
   function unsafeFunction(userInput) {
       // Security issue - should be flagged
       eval(userInput);
       return "dangerous code";
   }
   ```

2. **Create PR** with this code

3. **Check service hook history**:
   - Project Settings → Service hooks → Your webhook → History
   - Look for delivery attempts

### **Step 3: Monitor Function**

1. **Azure Portal** → **Function App** → **Monitor**
2. **Check for incoming requests** after PR creation
3. **Review AI analysis** in function logs

---

## 📊 **What You Should See**

### **If Service Hook Works (Extension Not Required)**:
- ✅ **Service hook delivers** to your Function (200 response)
- ✅ **Function processes** PR data and generates AI analysis
- ✅ **Logs show** AI review results
- ❌ **No comments** appear in PR (extension needed for that)

### **Success Indicators Without Extension**:
1. **Service hook history** shows successful deliveries
2. **Function logs** show webhook processing 
3. **AI analysis** generated and logged
4. **Function health** remains good

---

## 🎯 **Recommendation**

### **Short Term** (works now):
1. **Use direct service hook** approach
2. **Monitor AI analysis** via Function logs
3. **Manually review** AI feedback from logs
4. **Copy useful insights** to PR comments manually

### **Long Term** (ideal setup):
1. **Request admin** to install extension
2. **Extension will auto-post** AI comments to PRs
3. **Full automation** achieved

---

## 🔍 **Debugging Current Setup**

Run these commands to verify everything:

```powershell
# Test Function health
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/health"

# Test webhook manually
Invoke-WebRequest -Uri "https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review" -Method POST -ContentType "application/json" -InFile "test-payload.json"
```

Both should return **200 OK**.

---

## ✅ **Action Plan**

1. **Contact your Azure DevOps admin** to install the shared extension
2. **Meanwhile, test your service hook** with a real PR
3. **Check Function logs** for AI analysis results
4. **Verify webhook deliveries** in service hook history

**Your backend is perfect - you just need the extension installed to get automated PR comments! 🚀**
