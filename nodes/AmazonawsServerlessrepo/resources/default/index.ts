import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create Application",
					"value": "Create Application",
					"action": "Create Application",
					"description": "Creates an application, optionally including an AWS SAM file to create the first application version in the same call.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications"
						}
					}
				},
				{
					"name": "List Applications",
					"value": "List Applications",
					"action": "List Applications",
					"description": "Lists applications owned by the requester.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/applications"
						}
					}
				},
				{
					"name": "Create Application Version",
					"value": "Create Application Version",
					"action": "Create Application Version",
					"description": "Creates an application version.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}/versions/{{$parameter[\"semanticVersion\"]}}"
						}
					}
				},
				{
					"name": "Create Cloud Formation Change Set",
					"value": "Create Cloud Formation Change Set",
					"action": "Create Cloud Formation Change Set",
					"description": "Creates an AWS CloudFormation change set for the given application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}/changesets"
						}
					}
				},
				{
					"name": "Create Cloud Formation Template",
					"value": "Create Cloud Formation Template",
					"action": "Create Cloud Formation Template",
					"description": "Creates an AWS CloudFormation template.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}/templates"
						}
					}
				},
				{
					"name": "Delete Application",
					"value": "Delete Application",
					"action": "Delete Application",
					"description": "Deletes the specified application.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}"
						}
					}
				},
				{
					"name": "Get Application",
					"value": "Get Application",
					"action": "Get Application",
					"description": "Gets the specified application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}"
						}
					}
				},
				{
					"name": "Update Application",
					"value": "Update Application",
					"action": "Update Application",
					"description": "Updates the specified application.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}"
						}
					}
				},
				{
					"name": "Get Application Policy",
					"value": "Get Application Policy",
					"action": "Get Application Policy",
					"description": "Retrieves the policy for the application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}/policy"
						}
					}
				},
				{
					"name": "Put Application Policy",
					"value": "Put Application Policy",
					"action": "Put Application Policy",
					"description": "Sets the permission policy for an application. For the list of actions supported for this operation, see\n <a href=\"https://docs.aws.amazon.com/serverlessrepo/latest/devguide/access-control-resource-based.html#application-permissions\">Application \n Permissions</a>\n .",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}/policy"
						}
					}
				},
				{
					"name": "Get Cloud Formation Template",
					"value": "Get Cloud Formation Template",
					"action": "Get Cloud Formation Template",
					"description": "Gets the specified AWS CloudFormation template.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}/templates/{{$parameter[\"templateId\"]}}"
						}
					}
				},
				{
					"name": "List Application Dependencies",
					"value": "List Application Dependencies",
					"action": "List Application Dependencies",
					"description": "Retrieves the list of applications nested in the containing application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}/dependencies"
						}
					}
				},
				{
					"name": "List Application Versions",
					"value": "List Application Versions",
					"action": "List Application Versions",
					"description": "Lists versions for the specified application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}/versions"
						}
					}
				},
				{
					"name": "Unshare Application",
					"value": "Unshare Application",
					"action": "Unshare Application",
					"description": "<p>Unshares an application from an AWS Organization.</p><p>This operation can be called only from the organization's master account.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/applications/{{$parameter[\"applicationId\"]}}/unshare"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /applications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Author",
			"name": "author",
			"type": "string",
			"default": "",
			"description": "<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern \"^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$\";</p>",
			"routing": {
				"send": {
					"property": "author",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Home Page URL",
			"name": "homePageUrl",
			"type": "string",
			"default": "",
			"description": "A URL with more information about the application, for example the location of your GitHub repository for the application.",
			"routing": {
				"send": {
					"property": "homePageUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: \"^[a-zA-Z0-9+\\\\-_:\\\\/@]+$\";</p>",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "License Body",
			"name": "licenseBody",
			"type": "string",
			"default": "",
			"description": "<p>A local text file that contains the license of the app that matches the spdxLicenseID value of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>",
			"routing": {
				"send": {
					"property": "licenseBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "License URL",
			"name": "licenseUrl",
			"type": "string",
			"default": "",
			"description": "<p>A link to the S3 object that contains the license of the app that matches the spdxLicenseID value of your application.</p><p>Maximum size 5 MB</p><p>You can specify only one of licenseBody and licenseUrl; otherwise, an error results.</p>",
			"routing": {
				"send": {
					"property": "licenseUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "<p>The name of the application that you want to publish.</p><p>Minimum length=1. Maximum length=140</p><p>Pattern: \"[a-zA-Z0-9\\\\-]+\";</p>",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Readme Body",
			"name": "readmeBody",
			"type": "string",
			"default": "",
			"description": "<p>A local text readme file in Markdown language that contains a more detailed description of the application and how it works.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>",
			"routing": {
				"send": {
					"property": "readmeBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Readme URL",
			"name": "readmeUrl",
			"type": "string",
			"default": "",
			"description": "<p>A link to the S3 object in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p><p>You can specify only one of readmeBody and readmeUrl; otherwise, an error results.</p>",
			"routing": {
				"send": {
					"property": "readmeUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Semantic Version",
			"name": "semanticVersion",
			"type": "string",
			"default": "",
			"description": "<p>The semantic version of the application:</p><p>\n <a href=\"https://semver.org/\">https://semver.org/</a>\n </p>",
			"routing": {
				"send": {
					"property": "semanticVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Source Code Archive URL",
			"name": "sourceCodeArchiveUrl",
			"type": "string",
			"default": "",
			"description": "<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>",
			"routing": {
				"send": {
					"property": "sourceCodeArchiveUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Source Code URL",
			"name": "sourceCodeUrl",
			"type": "string",
			"default": "",
			"description": "A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.",
			"routing": {
				"send": {
					"property": "sourceCodeUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Spdx License ID",
			"name": "spdxLicenseId",
			"type": "string",
			"default": "",
			"description": "A valid identifier from <a href=\"https://spdx.org/licenses/\">https://spdx.org/licenses/</a>.",
			"routing": {
				"send": {
					"property": "spdxLicenseId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "templateBody",
			"type": "string",
			"default": "",
			"description": "<p>The local raw packaged AWS SAM template file of your application.\n The file has the format file://&lt;path>/&lt;filename>.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>",
			"routing": {
				"send": {
					"property": "templateBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "templateUrl",
			"type": "string",
			"default": "",
			"description": "<p>A link to the S3 object containing the packaged AWS SAM template of your application.</p><p>You can specify only one of templateBody and templateUrl; otherwise an error results.</p>",
			"routing": {
				"send": {
					"property": "templateUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "GET /applications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "maxItems",
			"description": "The total number of items to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "A token to specify where to start paginating.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "MaxItems",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Applications"
					]
				}
			}
		},
		{
			"displayName": "PUT /applications/{applicationId}/versions/{semanticVersion}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Semantic Version",
			"name": "semanticVersion",
			"required": true,
			"description": "The semantic version of the new version.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Source Code Archive URL",
			"name": "sourceCodeArchiveUrl",
			"type": "string",
			"default": "",
			"description": "<p>A link to the S3 object that contains the ZIP archive of the source code for this version of your application.</p><p>Maximum size 50 MB</p>",
			"routing": {
				"send": {
					"property": "sourceCodeArchiveUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Source Code URL",
			"name": "sourceCodeUrl",
			"type": "string",
			"default": "",
			"description": "A link to a public repository for the source code of your application, for example the URL of a specific GitHub commit.",
			"routing": {
				"send": {
					"property": "sourceCodeUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Template Body",
			"name": "templateBody",
			"type": "string",
			"default": "",
			"description": "The raw packaged AWS SAM template of your application.",
			"routing": {
				"send": {
					"property": "templateBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Template URL",
			"name": "templateUrl",
			"type": "string",
			"default": "",
			"description": "A link to the packaged AWS SAM template of your application.",
			"routing": {
				"send": {
					"property": "templateUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application Version"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{applicationId}/changesets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Capabilities",
			"name": "capabilities",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>A list of values that you must specify before you can deploy certain applications.\n Some applications might include resources that can affect permissions in your AWS\n account, for example, by creating new AWS Identity and Access Management (IAM) users.\n For those applications, you must explicitly acknowledge their capabilities by\n specifying this parameter.</p><p>The only valid values are CAPABILITY_IAM, CAPABILITY_NAMED_IAM,\n CAPABILITY_RESOURCE_POLICY, and CAPABILITY_AUTO_EXPAND.</p><p>The following resources require you to specify CAPABILITY_IAM or\n CAPABILITY_NAMED_IAM:\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-iam-group.html\">AWS::IAM::Group</a>,\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-instanceprofile.html\">AWS::IAM::InstanceProfile</a>,\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html\">AWS::IAM::Policy</a>, and\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-role.html\">AWS::IAM::Role</a>.\n If the application contains IAM resources, you can specify either CAPABILITY_IAM\n or CAPABILITY_NAMED_IAM. If the application contains IAM resources\n with custom names, you must specify CAPABILITY_NAMED_IAM.</p><p>The following resources require you to specify CAPABILITY_RESOURCE_POLICY:\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html\">AWS::Lambda::Permission</a>,\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-iam-policy.html\">AWS::IAM:Policy</a>,\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-applicationautoscaling-scalingpolicy.html\">AWS::ApplicationAutoScaling::ScalingPolicy</a>,\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html\">AWS::S3::BucketPolicy</a>,\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sqs-policy.html\">AWS::SQS::QueuePolicy</a>, and\n <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-sns-policy.html\">AWS::SNS:TopicPolicy</a>.</p><p>Applications that contain one or more nested applications require you to specify\n CAPABILITY_AUTO_EXPAND.</p><p>If your application template contains any of the above resources, we recommend that you review\n all permissions associated with the application before deploying. If you don't specify\n this parameter for an application that requires capabilities, the call will fail.</p>",
			"routing": {
				"send": {
					"property": "capabilities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Change Set Name",
			"name": "changeSetName",
			"type": "string",
			"default": "",
			"description": "This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href=\"https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet\">CreateChangeSet</a>\n </i> API.",
			"routing": {
				"send": {
					"property": "changeSetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "clientToken",
			"type": "string",
			"default": "",
			"description": "This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href=\"https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet\">CreateChangeSet</a>\n </i> API.",
			"routing": {
				"send": {
					"property": "clientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href=\"https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet\">CreateChangeSet</a>\n </i> API.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Notification Arns",
			"name": "notificationArns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href=\"https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet\">CreateChangeSet</a>\n </i> API.",
			"routing": {
				"send": {
					"property": "notificationArns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Parameter Overrides",
			"name": "parameterOverrides",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "A list of parameter values for the parameters of the application.",
			"routing": {
				"send": {
					"property": "parameterOverrides",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Resource Types",
			"name": "resourceTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href=\"https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet\">CreateChangeSet</a>\n </i> API.",
			"routing": {
				"send": {
					"property": "resourceTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Rollback Configuration",
			"name": "rollbackConfiguration",
			"type": "json",
			"default": "{\n  \"RollbackTriggers\": {}\n}",
			"description": "This property corresponds to the <i>AWS CloudFormation <a href=\"https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/RollbackConfiguration\">RollbackConfiguration</a>\n </i> Data Type.",
			"routing": {
				"send": {
					"property": "rollbackConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Semantic Version",
			"name": "semanticVersion",
			"type": "string",
			"default": "",
			"description": "<p>The semantic version of the application:</p><p>\n <a href=\"https://semver.org/\">https://semver.org/</a>\n </p>",
			"routing": {
				"send": {
					"property": "semanticVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Stack Name",
			"name": "stackName",
			"type": "string",
			"default": "",
			"description": "This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href=\"https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet\">CreateChangeSet</a>\n </i> API.",
			"routing": {
				"send": {
					"property": "stackName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "This property corresponds to the parameter of the same name for the <i>AWS CloudFormation <a href=\"https://docs.aws.amazon.com/goto/WebAPI/cloudformation-2010-05-15/CreateChangeSet\">CreateChangeSet</a>\n </i> API.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"type": "string",
			"default": "",
			"description": "<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>",
			"routing": {
				"send": {
					"property": "templateId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Change Set"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{applicationId}/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Template"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Template"
					]
				}
			}
		},
		{
			"displayName": "Semantic Version",
			"name": "semanticVersion",
			"type": "string",
			"default": "",
			"description": "<p>The semantic version of the application:</p><p>\n <a href=\"https://semver.org/\">https://semver.org/</a>\n </p>",
			"routing": {
				"send": {
					"property": "semanticVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Cloud Formation Template"
					]
				}
			}
		},
		{
			"displayName": "DELETE /applications/{applicationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "GET /applications/{applicationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Application"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Application"
					]
				}
			}
		},
		{
			"displayName": "Semantic Version",
			"name": "semanticVersion",
			"description": "The semantic version of the application to get.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "semanticVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Application"
					]
				}
			}
		},
		{
			"displayName": "PATCH /applications/{applicationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Author",
			"name": "author",
			"type": "string",
			"default": "",
			"description": "<p>The name of the author publishing the app.</p><p>Minimum length=1. Maximum length=127.</p><p>Pattern \"^[a-z0-9](([a-z0-9]|-(?!-))*[a-z0-9])?$\";</p>",
			"routing": {
				"send": {
					"property": "author",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "<p>The description of the application.</p><p>Minimum length=1. Maximum length=256</p>",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Home Page URL",
			"name": "homePageUrl",
			"type": "string",
			"default": "",
			"description": "A URL with more information about the application, for example the location of your GitHub repository for the application.",
			"routing": {
				"send": {
					"property": "homePageUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Labels",
			"name": "labels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>Labels to improve discovery of apps in search results.</p><p>Minimum length=1. Maximum length=127. Maximum number of labels: 10</p><p>Pattern: \"^[a-zA-Z0-9+\\\\-_:\\\\/@]+$\";</p>",
			"routing": {
				"send": {
					"property": "labels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Readme Body",
			"name": "readmeBody",
			"type": "string",
			"default": "",
			"description": "<p>A text readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>",
			"routing": {
				"send": {
					"property": "readmeBody",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Readme URL",
			"name": "readmeUrl",
			"type": "string",
			"default": "",
			"description": "<p>A link to the readme file in Markdown language that contains a more detailed description of the application and how it works.</p><p>Maximum size 5 MB</p>",
			"routing": {
				"send": {
					"property": "readmeUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "GET /applications/{applicationId}/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Application Policy"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Application Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Application Policy"
					]
				}
			}
		},
		{
			"displayName": "PUT /applications/{applicationId}/policy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Application Policy"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Application Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Statements",
			"name": "statements",
			"type": "json",
			"default": "[\n  {\n    \"Actions\": [\n      null\n    ],\n    \"PrincipalOrgIDs\": {},\n    \"Principals\": {},\n    \"StatementId\": {}\n  }\n]",
			"description": "An array of policy statements applied to the application.",
			"routing": {
				"send": {
					"property": "statements",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Application Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Application Policy"
					]
				}
			}
		},
		{
			"displayName": "GET /applications/{applicationId}/templates/{templateId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cloud Formation Template"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cloud Formation Template"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "templateId",
			"required": true,
			"description": "<p>The UUID returned by CreateCloudFormationTemplate.</p><p>Pattern: [0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}</p>",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cloud Formation Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Cloud Formation Template"
					]
				}
			}
		},
		{
			"displayName": "GET /applications/{applicationId}/dependencies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "maxItems",
			"description": "The total number of items to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "A token to specify where to start paginating.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Semantic Version",
			"name": "semanticVersion",
			"description": "The semantic version of the application to get.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "semanticVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "MaxItems",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Dependencies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Dependencies"
					]
				}
			}
		},
		{
			"displayName": "GET /applications/{applicationId}/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "maxItems",
			"description": "The total number of items to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "A token to specify where to start paginating.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Max Items",
			"name": "MaxItems",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxItems",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application Versions"
					]
				}
			}
		},
		{
			"displayName": "POST /applications/{applicationId}/unshare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unshare Application"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationId",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unshare Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "organizationId",
			"type": "string",
			"default": "",
			"description": "The AWS Organization ID to unshare the application from.",
			"routing": {
				"send": {
					"property": "organizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unshare Application"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unshare Application"
					]
				}
			}
		},
];
