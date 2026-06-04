import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import * as azdev from 'azure-devops-node-api';
import { GitPullRequestCommentThread, VersionControlChangeType } from 'azure-devops-node-api/interfaces/GitInterfaces';
import OpenAI from 'openai';

export async function prWebhook(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
    context.log('PR webhook triggered');
    try {
        const body = await request.text();
        const payload = JSON.parse(body);

        // Validate PR event
        if (!payload.resource || !payload.eventType?.includes('pullrequest')) {
            return { status: 200, body: 'Not a PR event' };
        }
        const pullRequest = payload.resource;
        const repositoryId = pullRequest.repository?.id;
        const pullRequestId = pullRequest.pullRequestId;
        if (!repositoryId || !pullRequestId) {
            return { status: 200, body: 'Missing repository ID or PR ID' };
        }

        // Connect to Azure DevOps
        const orgUrl = 'https://dev.azure.com/CosmoBrand';
        const token = process.env.AZURE_DEVOPS_PERSONAL_ACCESS_TOKEN;
        if (!token) return { status: 500, body: 'PAT token not found' };
        const authHandler = azdev.getPersonalAccessTokenHandler(token);
        const connection = new azdev.WebApi(orgUrl, authHandler);
        const gitApi = await connection.getGitApi();

        // Get PR changes (all files)
        const iterations = await gitApi.getPullRequestIterations(repositoryId, pullRequestId);
        const latestIteration = iterations[iterations.length - 1];
        const changes = await gitApi.getPullRequestIterationChanges(repositoryId, pullRequestId, latestIteration.id);
        // Get latest commit ID
        const commits = await gitApi.getPullRequestCommits(repositoryId, pullRequestId);
        const latestCommitId = commits[commits.length - 1]?.commitId;

        // Check for existing AI review comment for this commit
        const threads = await gitApi.getThreads(repositoryId, pullRequestId);
        const aiThreadExists = threads.some(thread =>
            thread.comments?.some(comment =>
                comment.content?.includes(`🤖 **AI Code Review** [${latestCommitId}]`)
            )
        );
        if (aiThreadExists) {
            return { status: 200, body: 'AI review already posted for this commit.' };
        }

        // Collect file changes
        const fileChanges: { path: string, changeType: string, sourceContent: string, targetContent?: string }[] = [];
        for (const change of changes.changeEntries) {
            const item = change.item;
            if (!item?.path) continue;
            const changeTypeStr = VersionControlChangeType[change.changeType];
            let sourceContent = '';
            let targetContent = '';
            if (changeTypeStr !== 'Delete') {
                sourceContent = await getFileContent(gitApi, repositoryId, item.path, latestIteration.sourceRefCommit?.commitId);
            }
            if (changeTypeStr === 'Edit') {
                targetContent = await getFileContent(gitApi, repositoryId, item.path, latestIteration.targetRefCommit?.commitId);
            }
            fileChanges.push({
                path: item.path,
                changeType: changeTypeStr,
                sourceContent,
                targetContent
            });
        }

        // Prepare prompt for OpenAI
        let prompt = `You are an expert code reviewer. Review the following PR file changes and provide specific, actionable comments for each file. Focus on optimization, security, maintainability, and best practices.\n\n`;
        for (const file of fileChanges) {
            prompt += `--- File: ${file.path} (${file.changeType}) ---\n`;
            if (file.changeType === 'add' || file.changeType === 'edit') {
                prompt += `CODE:\n${file.sourceContent.substring(0, 1500)}\n`;
            }
            if (file.changeType === 'edit' && file.targetContent) {
                prompt += `PREVIOUS CODE:\n${file.targetContent.substring(0, 1000)}\n`;
            }
        }

        
        // Call OpenAI for review
        const openai = new OpenAI({
            apiKey: process.env.AZURE_OPENAI_API_KEY,
            baseURL: `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_OPENAI_DEPLOYMENT_NAME}`,
            defaultQuery: { 'api-version': '2024-02-15-preview' },
            defaultHeaders: { 'api-key': process.env.AZURE_OPENAI_API_KEY },
        });
        const response = await openai.chat.completions.create({
            model: process.env.AZURE_OPENAI_DEPLOYMENT_NAME || 'gpt-4',
            messages: [
                { role: 'system', content: 'You are an expert senior software engineer and code reviewer. Provide detailed, specific, and constructive feedback on pull requests. Focus on code quality, best practices, security, and performance.' },
                { role: 'user', content: prompt }
            ],
            max_tokens: 2000,
            temperature: 0.1
        });
        const aiReview = response.choices[0]?.message?.content || 'Unable to generate AI review';

        // Post comment to PR
        const comment: GitPullRequestCommentThread = {
            comments: [{ content: `🤖 **AI Code Review** [${latestCommitId}]\n\n${aiReview}`, commentType: 1 }],
            status: 1
        };
        await gitApi.createThread(comment, repositoryId, pullRequestId);

        return { status: 200, body: 'AI comment posted successfully' };
    } catch (error) {
        return { status: 500, body: `Error: ${error instanceof Error ? error.message : 'Unknown error'}` };
    }
}

// Helper to fetch file content at a specific commit
async function getFileContent(gitApi: any, repositoryId: string, path: string, commitId: string | undefined): Promise<string> {
    try {
        if (!commitId) return '';
        const item = await gitApi.getItem(repositoryId, path, undefined, undefined, undefined, true, false, true, { version: commitId, versionType: 'commit' });
        return item?.content || '';
    } catch {
        return '';
    }
}

app.http('pr-webhook', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: prWebhook
});
