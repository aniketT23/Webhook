# 🧪 Local Testing Guide for AI PR Reviewer Extension

## 📋 Testing Overview

Here's how to test your AI PR Reviewer extension locally before deployment:

### 1. 🔧 Backend Function Testing

#### Option A: Test with Azure Functions Core Tools (Recommended)

```bash
# Install Azure Functions Core Tools
npm install -g azure-functions-core-tools@4 --unsafe-perm true

# Navigate to backend directory
cd backend

# Copy the test version over the main file
copy src\index-test.ts src\index.ts

# Start the function locally
func start
```

#### Option B: Test with Simple HTTP Server

```bash
# Navigate to backend directory
cd backend

# Install additional testing dependencies
npm install --save-dev express @types/express

# Run the test server (see test-server.js below)
node test-server.js
```

### 2. 📡 Test Webhook Endpoints

Once your function is running locally, test these endpoints:

#### Health Check
```bash
# GET request to health endpoint
curl http://localhost:7071/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "service": "AI PR Reviewer Backend",
  "version": "1.0.0-test",
  "timestamp": "2025-08-22T06:15:00.000Z",
  "environment": "development"
}
```

#### Webhook Test
```bash
# POST request with sample PR payload
curl -X POST http://localhost:7071/api/webhook/pr-review \
  -H "Content-Type: application/json" \
  -d @test-payload.json
```

### 3. 🎯 Extension Frontend Testing

#### Option A: Live Server Testing

```bash
# Install live server globally
npm install -g live-server

# Navigate to project root
cd ..

# Start live server for the hub
live-server --port=8080 --entry-file=src/hub/hub.html
```

#### Option B: Simple Python Server

```bash
# Navigate to project root
cd ..

# Start simple HTTP server
python -m http.server 8080
```

Then open: `http://localhost:8080/src/hub/hub.html`

### 4. 📝 Test Scenarios

#### Scenario 1: Basic Webhook Test
- ✅ Function starts without errors
- ✅ Health endpoint responds correctly
- ✅ Webhook accepts PR payload
- ✅ Returns structured JSON response

#### Scenario 2: Configuration Hub Test
- ✅ Hub loads without JavaScript errors
- ✅ Settings can be saved and loaded
- ✅ Test buttons show appropriate responses
- ✅ Status indicators work correctly

#### Scenario 3: Error Handling Test
- ✅ Invalid JSON payload handling
- ✅ Missing required fields handling
- ✅ Network error simulation

### 5. 🔍 Debugging Tips

#### Function Logs
- Check console output when running `func start`
- Use `context.log()` statements for debugging
- Monitor HTTP status codes and response bodies

#### Browser Developer Tools
- Open F12 in browser when testing the hub
- Check Console tab for JavaScript errors
- Monitor Network tab for API calls

#### Common Issues
- **CORS errors**: Add CORS headers in function responses
- **Port conflicts**: Change default ports if needed
- **Module not found**: Ensure all dependencies are installed

### 6. 📊 Test Data

Use these sample payloads for testing:

#### Sample PR Created Event
```json
{
  "eventType": "git.pullrequest.created",
  "resource": {
    "pullRequestId": 123,
    "repository": {
      "id": "test-repo-id",
      "name": "test-repository",
      "project": {
        "id": "test-project-id",
        "name": "Test Project"
      }
    },
    "sourceRefName": "refs/heads/feature/new-feature",
    "targetRefName": "refs/heads/main",
    "createdBy": {
      "displayName": "Test Developer",
      "uniqueName": "test.developer@company.com"
    },
    "title": "Add new security feature",
    "description": "This PR adds a new security validation feature"
  }
}
```

#### Sample PR Updated Event
```json
{
  "eventType": "git.pullrequest.updated",
  "resource": {
    "pullRequestId": 124,
    "repository": {
      "id": "test-repo-id",
      "name": "test-repository",
      "project": {
        "id": "test-project-id",
        "name": "Test Project"
      }
    },
    "sourceRefName": "refs/heads/feature/performance-improvement",
    "targetRefName": "refs/heads/main",
    "createdBy": {
      "displayName": "Test Developer",
      "uniqueName": "test.developer@company.com"
    },
    "title": "Optimize database queries",
    "description": "This PR improves query performance"
  }
}
```

### 7. ✅ Testing Checklist

Before moving to production deployment:

#### Backend Tests
- [ ] Health endpoint responds correctly
- [ ] Webhook accepts valid PR payloads
- [ ] Error handling works for invalid payloads
- [ ] Simulated AI analysis generates appropriate responses
- [ ] JSON responses are properly formatted

#### Frontend Tests
- [ ] Configuration hub loads without errors
- [ ] Settings can be saved and retrieved
- [ ] Test buttons provide feedback
- [ ] Status indicators update correctly
- [ ] Responsive design works on different screen sizes

#### Integration Tests
- [ ] Hub can communicate with local backend
- [ ] Webhook URL validation works
- [ ] Error notifications display correctly
- [ ] Settings persistence works

### 8. 🚀 Ready for Production

Once all local tests pass:

1. **Deploy Backend**: Use `azd up` to deploy to Azure
2. **Update Configuration**: Set production environment variables
3. **Package Extension**: Build and create `.vsix` file
4. **Install in Azure DevOps**: Upload and configure service hooks
5. **Production Test**: Create a test PR and verify end-to-end functionality

### 9. 🔧 Troubleshooting

#### Function Won't Start
- Check Node.js version (needs 18+)
- Verify Azure Functions Core Tools installation
- Check for port conflicts (default 7071)

#### Hub Won't Load
- Verify all HTML/CSS/JS files are present
- Check browser console for errors
- Ensure local server is running

#### CORS Issues
- Add appropriate CORS headers to function responses
- Use browser in developer mode if needed for testing

---

## 🎯 Quick Start Testing Commands

```bash
# 1. Prepare backend for testing
cd backend
copy src\index-test.ts src\index.ts
npm install

# 2. Start function locally
func start

# 3. In another terminal, test health endpoint
curl http://localhost:7071/api/health

# 4. Test with sample PR payload
curl -X POST http://localhost:7071/api/webhook/pr-review \
  -H "Content-Type: application/json" \
  -d "{\"eventType\":\"git.pullrequest.created\",\"resource\":{\"pullRequestId\":123,\"repository\":{\"name\":\"test\"},\"title\":\"Test PR\",\"createdBy\":{\"displayName\":\"Tester\"}}}"

# 5. Start frontend testing
cd ..
live-server --port=8080 --entry-file=src/hub/hub.html
```

Your extension is working correctly when:
- ✅ Backend responds to health checks
- ✅ Webhook processes PR events successfully
- ✅ Configuration hub loads and functions properly
- ✅ All test scenarios pass without errors
