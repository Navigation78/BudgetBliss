# BudgetBliss

A mobile budgeting app for young Kenyan gig workers with irregular income. It
reads M-Pesa transaction messages on the phone and turns them into transactions,
budgets and insights, so users do not have to type anything in by hand.

**Status: work in progress.** The app has been migrated to Expo and the Azure
infrastructure is defined in Terraform. The backend is being ported from AWS to
Azure, and SMS reading is the next major feature. See the roadmap below.

## The problem

Existing budgeting tools offer little customization, so they do not help gig
workers manage irregular income. BudgetBliss aims to use cloud-based automation
to track spending and adapt budgets to variable income.

## Planned features

- Automatic detection and parsing of M-Pesa SMS transactions (Android)
- Budgets that adapt to irregular income
- Automatic transaction categorization
- Spending analytics and a dashboard
- Daily tips and streaks
- Offline support with background sync

## Architecture

```mermaid
flowchart LR
    A[M-Pesa SMS] --> B[Expo app on Android]
    B --> C[Azure Functions API]
    C --> D[(Cosmos DB)]
    C --> E[Blob Storage]
    F[Firebase Auth] --> B
    F --> C
```

The app parses messages on the device, stores them locally, and syncs them to a
serverless backend. The backend verifies Firebase tokens and stores data in
Cosmos DB.

## Tech stack

| Area | Technology |
|---|---|
| Mobile | React Native with Expo (development builds), TypeScript and JavaScript |
| Styling | Tailwind CSS |
| Backend | Azure Functions (Flex Consumption), Node.js |
| Database | Azure Cosmos DB (free tier) |
| Storage | Azure Blob Storage |
| Monitoring | Application Insights |
| Authentication | Firebase Authentication |
| Infrastructure as code | Terraform |

## Repository structure

```text
backend/          Serverless API code (being ported from AWS to Azure)
infrastructure/
  terraform/      Azure infrastructure, defined in main.tf
  AWS/            Original AWS setup, kept for reference
mobile/           Expo app (screens, navigation, services)
docs/decisions/   Why the project is built the way it is
```

## Documentation

Design choices and their reasons are recorded in [docs/decisions](docs/decisions).

## Getting started

**Prerequisites:** Node.js 22 or newer, Git, an Android device, the Azure CLI,
Terraform and Azure Functions Core Tools (the last three are only needed for
the infrastructure and backend work).

### Mobile app

```bash
cd mobile
npm install
npx expo start
```

SMS features need a custom development build. Expo Go cannot run them.

### Infrastructure

```bash
cd infrastructure/terraform

# Create terraform.tfvars with your own subscription_id and alert_email
# (this file is ignored by Git)
az login
terraform init
terraform plan
terraform apply
```

The backend is not yet deployable on Azure. This section will grow as it is ported.

## Privacy and security

- Only M-Pesa messages are processed. Other SMS content is never stored.
- Secrets, Terraform state and private variables are excluded from Git.
- Full message text should never be logged.

## Roadmap

- [x] Migrate the mobile app from bare React Native to Expo
- [x] Define the Azure infrastructure in Terraform
- [ ] Deploy the Azure infrastructure
- [ ] Port the backend from AWS to Azure Functions, starting with transactions
- [ ] Read and parse M-Pesa SMS messages on the device
- [ ] Add Firebase Authentication
- [ ] Add local storage, duplicate detection and background sync
- [ ] Connect budgets, analytics and tips to real data

## License

See the [LICENSE](LICENSE) file.