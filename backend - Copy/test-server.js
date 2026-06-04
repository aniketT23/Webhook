const express = require('express');
const app = express();
const port = 7071;

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Health endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'AI PR Reviewer Backend',
    version: '1.0.0-test',
    timestamp: new Date().toISOString(),
    environment: 'development'
  });
});

// Webhook endpoint
app.post('/api/webhook/pr-review', (req, res) => {
  console.log('📨 Received webhook request');
  console.log('Headers:', req.headers);
  console.log('Body:', JSON.stringify(req.body, null, 2));

  const { eventType, resource } = req.body;

  if (!eventType || !resource) {
    return res.status(400).json({
      error: 'Invalid payload',
      message: 'Missing eventType or resource',
      timestamp: new Date().toISOString()
    });
  }

  // Simulate AI analysis
  const mockAnalysis = {
    pullRequestId: resource.pullRequestId || 'unknown',
    repository: resource.repository?.name || 'unknown',
    analysis: {
      overallScore: Math.floor(Math.random() * 40) + 60, // Random score 60-100
      issues: [
        {
          type: 'security',
          severity: 'medium',
          file: 'src/auth.js',
          line: 42,
          message: 'Consider using parameterized queries to prevent SQL injection',
          suggestion: 'Use prepared statements or an ORM for database queries'
        },
        {
          type: 'performance',
          severity: 'low',
          file: 'src/utils.js',
          line: 15,
          message: 'This function could be optimized for better performance',
          suggestion: 'Consider caching the result or using a more efficient algorithm'
        }
      ],
      suggestions: [
        'Add unit tests for the new authentication logic',
        'Consider implementing rate limiting for API endpoints',
        'Documentation could be improved for the new security features'
      ],
      metrics: {
        complexity: 'Medium',
        maintainability: 'Good',
        testCoverage: 'Needs Improvement'
      }
    },
    aiProvider: 'Mock AI Service',
    processingTime: Math.floor(Math.random() * 3000) + 1000, // Random 1-4 seconds
    timestamp: new Date().toISOString()
  };

  console.log('🤖 Generated mock AI analysis');
  
  res.json({
    success: true,
    eventType,
    ...mockAnalysis
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error('❌ Server error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: error.message,
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `Endpoint ${req.method} ${req.path} not found`,
    availableEndpoints: [
      'GET /api/health',
      'POST /api/webhook/pr-review'
    ],
    timestamp: new Date().toISOString()
  });
});

app.listen(port, () => {
  console.log(`🚀 Test server running at http://localhost:${port}`);
  console.log(`📊 Health check: http://localhost:${port}/api/health`);
  console.log(`🔗 Webhook endpoint: http://localhost:${port}/api/webhook/pr-review`);
  console.log('\n📝 Available test commands:');
  console.log(`   Health: curl http://localhost:${port}/api/health`);
  console.log(`   Webhook: curl -X POST http://localhost:${port}/api/webhook/pr-review -H "Content-Type: application/json" -d @test-payload.json`);
});
