# 0003: Move the serverless backend from AWS to Azure, managed with Terraform

Date: 2026-11-29
Status: Accepted. Deployment in progress.

## Context
The original backend ran on AWS (Lambda, API Gateway, DynamoDB, Cognito,
EventBridge, SNS, S3, CloudWatch). The AWS account is no longer available.
The project must stay serverless, and cost must stay inside the Azure free account.

## Decision
Rebuild the backend on Azure and define all infrastructure in one Terraform file,
`infrastructure/terraform/main.tf`, so nothing is created by hand in the portal.

| Need | AWS (old) | Azure (new) |
|---|---|---|
| API and jobs | Lambda, API Gateway, EventBridge | Azure Functions, Flex Consumption plan, with HTTP and timer triggers |
| Database | DynamoDB | Cosmos DB for NoSQL, free tier, provisioned 400 RU/s shared |
| Files | S3 | Blob Storage (also required by Functions) |
| Logs | CloudWatch | Application Insights with a daily ingestion cap |
| Login | Cognito | Firebase Authentication (backend only verifies tokens) |
| Notifications | SNS | Expo push notifications, no Azure resource |
| Keys | KMS | Not used. Data is encrypted at rest by default |
| AI | OpenAI | Unchanged, kept outside Azure, set up later |

## Why
- Terraform removes click-ops and works across clouds, which is a skill worth learning.
- Cosmos DB free tier cannot be combined with the serverless billing mode. A
  400 RU/s shared database stays inside the free 1000 RU/s and 25 GB, and the
  result is still fully managed with no server to run.
- Flex Consumption is the plan Microsoft recommends for new function apps.
- Azure Functions has HTTP triggers built in, so no separate API gateway is needed.

## Consequences
- Models, validators and budget logic carry over. The database service, auth
  middleware, function entry points and deploy setup must be rewritten.
- Azure refused new resources in West Europe and had no Cosmos DB capacity in
  North Europe. Cosmos DB gets its own region setting, `cosmos_location`.
- Terraform state and `terraform.tfvars` can hold secrets and are ignored by Git.
- Budget alerts only send emails. The log cap and instance limit are the real brakes.
- The Azure free account credit lasts up to 30 days. After that, services are
  disabled until the account is upgraded to pay-as-you-go.
- The old AWS files are kept in `infrastructure/AWS` for reference only.