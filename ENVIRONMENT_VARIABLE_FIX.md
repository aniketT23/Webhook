# 🔍 Quick Debug: Check Environment Variables

## 🧪 **Test Your Function Now**

1. **Create a new PR** in your organization where the extension is installed
2. **Monitor Application Insights** for logs
3. **Check for PAT token detection**

## 📊 **Debug Queries in Application Insights**

### **Check if PAT Token is Found:**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(30m)
| where message contains "PAT token found" or message contains "PAT token not configured"
| project timestamp, message
| order by timestamp desc
```

### **Check Available Environment Variables:**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(30m)
| where message contains "Available environment variables"
| project timestamp, message
| order by timestamp desc
```

### **Check Function Execution:**
```kusto
traces
| where cloud_RoleName contains "func-ai-pr-reviewer"
| where timestamp > ago(30m)
| project timestamp, severityLevel, message
| order by timestamp desc
| take 20
```

## 🎯 **Expected Results**

After the fix, you should see:
- ✅ "✅ PAT token found and configured"
- ✅ "🔌 Connecting to Azure DevOps..."
- ✅ "✅ Comment posted successfully! Thread ID: X"

## 🚀 **Next Steps**

1. **Create a test PR** in your organization
2. **Run the debug queries** above
3. **Check if AI comment appears** in the PR

**The environment variable name is now correctly matched! Your AI comments should start working.** 🤖✨
