# 🧪 End-to-End Testing Guide

## 🎯 Current Status
- Extension Package: `YourPublisherName.ai-pr-reviewer-1.0.0.vsix` ✅
- Azure Function: `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/` ✅

---

## 📋 Testing Checklist

### Phase 1: Extension Installation ⏳
- [ ] Access Azure DevOps Organization Settings
- [ ] Upload extension via "Manage extensions"
- [ ] Confirm successful installation
- [ ] Verify extension appears in installed extensions list

### Phase 2: Service Hook Configuration ⏳
- [ ] Navigate to Project Settings → Service hooks
- [ ] Create new Web Hook subscription
- [ ] Configure for "Pull request created" events
- [ ] Set webhook URL to your Function endpoint
- [ ] Test the webhook connection
- [ ] Save service hook configuration

### Phase 3: End-to-End Testing ⏳
- [ ] Create test repository (if needed)
- [ ] Create feature branch with code changes
- [ ] Open pull request with meaningful changes
- [ ] Verify webhook triggers (check Function logs)
- [ ] Confirm AI analysis appears as PR comments
- [ ] Test different code scenarios

---

## 🚀 Quick Test Steps

### Step 1: Install Extension in Azure DevOps

1. **Go to your organization**: `https://dev.azure.com/[YourOrg]`
2. **Organization Settings** → **Extensions** → **Manage extensions**
3. **Upload new extension** → Select `YourPublisherName.ai-pr-reviewer-1.0.0.vsix`
4. **Install** and confirm

### Step 2: Configure Service Hook

1. **Project Settings** → **Service hooks** → **Create subscription**
2. **Configure webhook**:
   ```
   Service: Web Hooks
   Event: Pull request created
   URL: https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/webhook/pr-review
   Resource details: All
   ```
3. **Test connection** and **Finish**

### Step 3: Test with Sample PR

1. **Create test repository** in your Azure DevOps project
2. **Create sample files** to modify:

```javascript
// sample-function.js
function calculateTotal(items) {
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        total += items[i].price;
    }
    return total;
}

function processOrder(order) {
    // Missing validation
    return order.items.map(item => item.name);
}
```

3. **Create feature branch** and **modify files**:
   - Add intentional issues (missing validation, potential null reference)
   - Add some improvements (better error handling)

4. **Create Pull Request**:
   - Add meaningful title: "Feature: Add order processing with validation"
   - Add description explaining changes
   - Set reviewers if needed

### Step 4: Verify Integration

1. **Check Function Logs**:
   - Go to Azure Portal → Your Function App
   - Monitor → Application Insights → Live metrics
   - Verify webhook received and processed

2. **Check PR Comments**:
   - Return to your PR in Azure DevOps
   - Look for automated comments from the AI reviewer
   - Verify comments are contextual and helpful

3. **Test Different Scenarios**:
   - Update the PR with more changes
   - Create PR with different file types
   - Test with various code quality issues

---

## 🔍 Debugging Common Issues

### Extension Not Installing
- **Check organization permissions**: Ensure you have admin rights
- **Verify .vsix file**: Re-create if corrupted
- **Browser issues**: Try incognito mode or different browser

### Service Hook Not Triggering
- **Verify URL**: Ensure Function endpoint is correct and accessible
- **Check filters**: Remove restrictive filters during testing
- **Network issues**: Test webhook URL directly in browser

### AI Comments Not Appearing
- **Function logs**: Check Application Insights for errors
- **Authentication**: Verify OpenAI API key and deployment
- **Response format**: Ensure function returns proper Azure DevOps comment format

---

## 📊 Success Indicators

✅ **Extension installed successfully**
✅ **Service hook configured and tested**
✅ **Webhook receives PR events**
✅ **Function processes webhooks without errors**
✅ **AI analysis generates relevant feedback**
✅ **Comments appear in PR conversations**

---

## 🎯 Next Steps After Successful Test

1. **Configure additional repositories** for the service hook
2. **Customize AI prompts** for your team's coding standards
3. **Set up monitoring alerts** for function failures
4. **Document usage guidelines** for your development team
5. **Consider adding more event types** (PR updates, commits)

---

## 🆘 Need Help?

If you encounter issues:

1. **Check function health**: Visit `https://func-ai-pr-reviewer-dev-eyfqckh2btgwf2eq.westeurope-01.azurewebsites.net/api/health`
2. **Review Application Insights**: Look for errors and performance issues
3. **Test webhook manually**: Use tools like Postman with test payload
4. **Verify Azure DevOps permissions**: Ensure service has necessary access

Good luck with your testing! 🚀
