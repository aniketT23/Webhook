#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🧪 AI PR Reviewer Extension - Quick Test Suite${NC}"
echo

# Function to test health endpoint
test_health() {
    echo -e "${YELLOW}Testing health endpoint...${NC}"
    
    response=$(curl -s -w "\n%{http_code}" http://localhost:7071/api/health 2>/dev/null)
    
    if [ $? -eq 0 ]; then
        http_code=$(echo "$response" | tail -n1)
        body=$(echo "$response" | sed '$d')
        
        if [ "$http_code" = "200" ]; then
            echo -e "${GREEN}✅ Health endpoint responded successfully${NC}"
            echo -e "${BLUE}Response:${NC} $body"
        else
            echo -e "${RED}❌ Health endpoint returned HTTP $http_code${NC}"
            echo -e "${RED}Response:${NC} $body"
        fi
    else
        echo -e "${RED}❌ Health endpoint is not accessible${NC}"
        echo -e "${YELLOW}💡 Make sure the backend server is running${NC}"
    fi
    echo
}

# Function to test webhook endpoint
test_webhook() {
    echo -e "${YELLOW}Testing webhook endpoint...${NC}"
    
    # Create test payload if it doesn't exist
    if [ ! -f "test-payload.json" ]; then
        echo -e "${YELLOW}Creating test payload...${NC}"
        cat > test-payload.json << 'EOF'
{
  "eventType": "git.pullrequest.created",
  "resource": {
    "pullRequestId": 123,
    "repository": {
      "name": "test-repository"
    },
    "title": "Test PR for AI Review",
    "createdBy": {
      "displayName": "Test Developer"
    }
  }
}
EOF
    fi
    
    response=$(curl -s -w "\n%{http_code}" -X POST \
        -H "Content-Type: application/json" \
        -d @test-payload.json \
        http://localhost:7071/api/webhook/pr-review 2>/dev/null)
    
    if [ $? -eq 0 ]; then
        http_code=$(echo "$response" | tail -n1)
        body=$(echo "$response" | sed '$d')
        
        if [ "$http_code" = "200" ]; then
            echo -e "${GREEN}✅ Webhook endpoint processed successfully${NC}"
            echo -e "${BLUE}Response:${NC}"
            echo "$body" | python -m json.tool 2>/dev/null || echo "$body"
        else
            echo -e "${RED}❌ Webhook endpoint returned HTTP $http_code${NC}"
            echo -e "${RED}Response:${NC} $body"
        fi
    else
        echo -e "${RED}❌ Webhook endpoint is not accessible${NC}"
        echo -e "${YELLOW}💡 Make sure the backend server is running${NC}"
    fi
    echo
}

# Function to check if server is running
check_server() {
    echo -e "${YELLOW}Checking if server is running...${NC}"
    
    if curl -s http://localhost:7071 >/dev/null 2>&1; then
        echo -e "${GREEN}✅ Server is running on port 7071${NC}"
        return 0
    else
        echo -e "${RED}❌ Server is not running on port 7071${NC}"
        return 1
    fi
}

# Function to run all tests
run_all_tests() {
    echo -e "${BLUE}🔍 Running comprehensive test suite...${NC}"
    echo
    
    if check_server; then
        test_health
        test_webhook
        
        echo -e "${GREEN}🎉 Test suite completed!${NC}"
        echo -e "${BLUE}Next steps:${NC}"
        echo "1. If tests pass, your backend is working correctly"
        echo "2. Test the frontend by opening src/hub/hub.html in a browser"
        echo "3. Use the configuration hub to test webhook connectivity"
    else
        echo -e "${YELLOW}💡 To start the server:${NC}"
        echo "   - Run: ./start-backend-test.bat (Windows)"
        echo "   - Or: cd backend && func start"
        echo "   - Or: cd backend && node test-server.js"
    fi
}

# Function to show help
show_help() {
    echo -e "${BLUE}Available test commands:${NC}"
    echo "  health    - Test health endpoint"
    echo "  webhook   - Test webhook endpoint"
    echo "  server    - Check if server is running"
    echo "  all       - Run all tests"
    echo "  help      - Show this help"
    echo
    echo -e "${BLUE}Examples:${NC}"
    echo "  ./test-extension.sh health"
    echo "  ./test-extension.sh webhook"
    echo "  ./test-extension.sh all"
}

# Main script logic
case "${1:-all}" in
    "health")
        test_health
        ;;
    "webhook")
        test_webhook
        ;;
    "server")
        check_server
        ;;
    "all")
        run_all_tests
        ;;
    "help"|"-h"|"--help")
        show_help
        ;;
    *)
        echo -e "${RED}❌ Unknown command: $1${NC}"
        echo
        show_help
        exit 1
        ;;
esac
