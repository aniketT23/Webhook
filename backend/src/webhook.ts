import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { WebApi, getPersonalAccessTokenHandler } from 'azure-devops-node-api';
import { GitApi } from 'azure-devops-node-api/GitApi';

export async function webhook(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log('🚀 AI PR Reviewer webhook triggered');

    try {
        // Parse the webhook payload
        const body = await request.json() as any;
        const { eventType, resource } = body;

        context.log('📨 Event Type:', eventType);
        context.log('📋 Resource:', JSON.stringify(resource, null, 2));

        if (!eventType || !resource) {
            return {
                status: 400,
                jsonBody: {
                    error: 'Invalid payload',
                    message: 'Missing eventType or resource'
                }
            };
        }

        // Extract PR information
        const pullRequestId = resource.pullRequestId;
        const repositoryId = resource.repository?.id;
        const projectId = resource.repository?.project?.id;
        const organizationUrl = resource.repository?.remoteUrl?.replace(/\/_git\/.*$/, '');
        const prTitle = resource.title || 'Unknown PR';

        context.log('🔍 PR Details:', {
            pullRequestId,
            repositoryId,
            projectId,
            organizationUrl,
            prTitle
        });

        if (!pullRequestId || !repositoryId || !organizationUrl) {
            context.log('❌ Missing required PR information');
            return {
                status: 400,
                jsonBody: {
                    error: 'Missing required PR information',
                    message: 'pullRequestId, repositoryId, or organizationUrl not found'
                }
            };
        }

        // Get PAT token from environment variables
        const patToken = process.env.AZURE_DEVOPS_PERSONAL_ACCESS_TOKEN;
        if (!patToken) {
            context.log('❌ Azure DevOps PAT token not configured');
            context.log('🔧 Available environment variables:', Object.keys(process.env).filter(key => key.startsWith('AZURE')));
            return {
                status: 500,
                jsonBody: {
                    error: 'Configuration error',
                    message: 'Azure DevOps PAT token not configured'
                }
            };
        }
        context.log('✅ PAT token found and configured');

        // Initialize Azure DevOps API connection
        context.log('🔌 Connecting to Azure DevOps...');
        context.log('🌐 Organization URL:', organizationUrl);
        
        try {
            const authHandler = getPersonalAccessTokenHandler(patToken);
            const connection = new WebApi(organizationUrl, authHandler);
            const gitApi: GitApi = await connection.getGitApi();

            // Get PR details and changes
            context.log('📥 Fetching PR details...');
            const pullRequest = await gitApi.getPullRequest(repositoryId, pullRequestId);
            context.log('📋 PR fetched successfully:', pullRequest?.title || 'No title');
            context.log('🔍 PR object keys:', Object.keys(pullRequest || {}));
            
            // Generate AI analysis (mock for now)
            const aiAnalysis = generateAIAnalysis(prTitle, pullRequest);
            context.log('🤖 Generated AI analysis:', JSON.stringify(aiAnalysis, null, 2));

            // Format AI comment
            const commentContent = formatAIComment(aiAnalysis);

            // Post comment to PR
            context.log('💬 Posting AI comment to PR...');
            const thread = {
                comments: [
                    {
                        parentCommentId: 0,
                        content: commentContent,
                        commentType: 1 // Text comment
                    }
                ],
                status: 1, // Active
                properties: {
                    'Microsoft.TeamFoundation.Discussion.SupportsMarkdown': {
                        type: 'System.Boolean',
                        value: 'True'
                    }
                }
            };

            const createdThread = await gitApi.createThread(thread, repositoryId, pullRequestId);
            context.log('✅ Comment posted successfully! Thread ID:', createdThread.id);
            context.log('🔗 Comment URL: https://dev.azure.com/{org}/{project}/_git/{repo}/pullrequest/{prId}');

            return {
                status: 200,
                jsonBody: {
                    success: true,
                    message: 'AI PR review completed and comment posted',
                    data: {
                        pullRequestId,
                        threadId: createdThread.id,
                        analysis: aiAnalysis
                    }
                }
            };
            
        } catch (apiError) {
            context.log('❌ Azure DevOps API Error:', apiError);
            
            // Return success but log that we couldn't post comment
            const aiAnalysis = generateAIAnalysis(prTitle, { pullRequestId });
            context.log('🤖 Generated AI analysis (without API call):', JSON.stringify(aiAnalysis, null, 2));
            
            return {
                status: 200,
                jsonBody: {
                    success: true,
                    message: 'AI analysis completed but could not post comment due to API error',
                    data: {
                        pullRequestId,
                        analysis: aiAnalysis,
                        error: apiError instanceof Error ? apiError.message : 'Unknown API error'
                    }
                }
            };
        }

    } catch (error) {
        context.log('❌ Error processing webhook:', error);
        return {
            status: 500,
            jsonBody: {
                error: 'Internal server error',
                message: error instanceof Error ? error.message : 'Unknown error'
            }
        };
    }
}

function generateAIAnalysis(prTitle: string, pullRequest: any) {
    // Mock AI analysis - replace with actual Azure OpenAI integration
    const currentTime = new Date().toISOString();
    
    // Safely access pullRequest properties
    const pullRequestId = pullRequest?.pullRequestId || pullRequest?.id || 'unknown';
    
    return {
        prTitle,
        pullRequestId: pullRequestId,
        overallAssessment: `Analyzed PR "${prTitle}" - The code changes look good overall with some suggestions for improvement.`,
        codeQuality: 'Good',
        securityRisks: 'Low',
        suggestions: [
            '🔒 Consider adding input validation for user inputs',
            '🛡️ Add error handling for database operations',
            '🔐 Consider using prepared statements to prevent SQL injection',
            '📝 Add logging for debugging purposes',
            '🧪 Consider adding unit tests for new functionality'
        ],
        detailedFindings: [
            {
                type: 'suggestion',
                severity: 'medium',
                message: 'Consider implementing input validation',
                file: 'Modified files detected',
                line: 0
            },
            {
                type: 'security',
                severity: 'low',
                message: 'Review authentication logic for security best practices',
                file: 'Authentication related changes',
                line: 0
            }
        ],
        metrics: {
            complexity: 'Medium',
            maintainability: 'Good',
            testCoverage: 'Needs Review'
        },
        timestamp: currentTime,
        aiProvider: 'Azure OpenAI (Mock Mode)',
        processingTime: '2.3s'
    };
}

function formatAIComment(analysis: any): string {
    return `
## 🤖 AI Code Review

**Overall Assessment:** ${analysis.overallAssessment}

### 📊 Quality Metrics
- **Code Quality:** ${analysis.codeQuality}
- **Security Risk:** ${analysis.securityRisks}
- **Complexity:** ${analysis.metrics.complexity}
- **Maintainability:** ${analysis.metrics.maintainability}

### 💡 Suggestions
${analysis.suggestions.map((suggestion: string) => `- ${suggestion}`).join('\n')}

### 🔍 Detailed Findings
${analysis.detailedFindings.map((finding: any) => 
    `- **${finding.type.toUpperCase()}** (${finding.severity}): ${finding.message}`
).join('\n')}

---
*🤖 This review was generated by AI PR Reviewer AT*  
*⏱️ Processing time: ${analysis.processingTime} | Generated: ${new Date(analysis.timestamp).toLocaleString()}*
`;
}

app.http('webhook', {
    methods: ['GET', 'POST'],
    authLevel: 'anonymous',
    route: 'webhook/pr-review',
    handler: webhook,
});

// Health check endpoint
app.http('health', {
    methods: ['GET'],
    authLevel: 'anonymous',
    route: 'health',
    handler: async (request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> => {
        return {
            status: 200,
            jsonBody: {
                status: 'healthy',
                service: 'AI PR Reviewer',
                version: '1.0.0',
                timestamp: new Date().toISOString(),
                environment: process.env.AZURE_FUNCTIONS_ENVIRONMENT || 'production'
            }
        };
    },
});
