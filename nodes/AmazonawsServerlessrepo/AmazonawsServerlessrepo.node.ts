import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsServerlessrepo implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Serverlessrepo',
		name: 'N8nDevAmazonawsServerlessrepo',
		icon: { light: 'file:./amazonaws-serverlessrepo.png', dark: 'file:./amazonaws-serverlessrepo.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'AWS Serverless Application Repository enables developers and enterprises to quickly find serverless applications.',
		defaults: { name: 'Amazonaws Serverlessrepo' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsServerlessrepoApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
