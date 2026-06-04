# 🎯 Quick Deployment Checklist

## Before You Start
- [ ] Have Azure subscription access
- [ ] Have Azure DevOps organization access
- [ ] Have necessary permissions to create resources

## Azure Resources (In Order)
1. [ ] **Resource Group**: `rg-ai-pr-reviewer-dev`
2. [ ] **Storage Account**: `staiprreviewerdev` (globally unique name)
3. [ ] **Log Analytics Workspace**: `log-ai-pr-reviewer-dev`
4. [ ] **Application Insights**: `appi-ai-pr-reviewer-dev`
5. [ ] **Azure OpenAI**: `oai-ai-pr-reviewer-dev`
   - [ ] Deploy GPT-4 model: `gpt-4-deployment`
6. [ ] **Function App**: `func-ai-pr-reviewer-dev` (globally unique name)

## Configuration
- [ ] Function App application settings configured
- [ ] Azure OpenAI API key added to Function App
- [ ] Azure DevOps PAT created and configured
- [ ] Function App managed identity enabled
- [ ] CORS configured for Azure DevOps domains

## Deployment
- [ ] Function code deployed to Azure
- [ ] Health endpoint tested (GET /api/health)
- [ ] Webhook endpoint tested (POST /api/webhook/pr-review)
- [ ] Function URL copied for Azure DevOps configuration

## Monitoring
- [ ] Application Insights receiving data
- [ ] Log Analytics workspace collecting logs
- [ ] Alerts configured (optional)

## Next Steps
- [ ] Package Azure DevOps extension (.vsix)
- [ ] Install extension in Azure DevOps
- [ ] Configure service hooks
- [ ] Test with real PR

---

## 🚨 Important Notes

**Globally Unique Names Required:**
- Storage Account name (letters/numbers only)
- Function App name
- Azure OpenAI service name

**Security:**
- Store Azure DevOps PAT securely
- Use managed identity when possible
- Configure CORS properly

**Costs:**
- Consumption plan for Function App = pay per execution
- OpenAI charges per token usage
- Monitor costs in Azure Cost Management
