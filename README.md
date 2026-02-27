# Request Tracker for mindful-engineer.in (Low-Cost AWS)

This project is now set up for a **minimum baseline cost** deployment:

- Frontend: **S3 + CloudFront**
- Backend API: **AWS Lambda Function URL**
- Storage/analytics: **DynamoDB (on-demand + TTL)**
- DNS + SSL: **Route 53 + ACM**

This avoids EC2/ALB fixed monthly costs and scales pay-per-use.

## Multi-project domain structure

The app now acts like a portfolio shell with routes:

- `/` -> projects home page
- `/request-tracker` -> request tracker dashboard
- `/cost-tracker` -> AWS cost tracker dashboard

You can add more project pages as new routes in `src/App.jsx`, so one domain can show many sub-projects.

## What gets tracked

Each visit sends a lightweight collect event to `/api/collect` and stores:

- time
- source IP
- IP-based location (city/region/country when available)
- path
- method

Dashboard reads:

- `GET /api/stats` (day/week/month/total)
- `GET /api/requests` (recent live activity)
- `GET /api/costs` (daily/monthly cost summary + service-wise current month cost)

## Frontend folder structure

```text
src/
  app/
    App.jsx
  projects/
    home/
      HomePage.jsx
    request-tracker/
      RequestTrackerPage.jsx
    cost-tracker/
      CostTrackerPage.jsx
  shared/
    api.js
    components/
      StatCard.jsx
  main.jsx
  styles.css
```

## GitHub deployment flow

A CI/CD workflow is included at `.github/workflows/deploy.yml`.

On push to `main`, it:

1. Builds + deploys SAM backend
2. Reads `ApiBaseUrl` from CloudFormation output
3. Builds frontend with that API URL
4. Syncs `dist/` to S3
5. Invalidates CloudFront cache

To enable it, create GitHub secret:

- `AWS_ROLE_TO_ASSUME`: IAM role ARN trusted by GitHub OIDC

The workflow uses fixed env values for this project:

- region `ap-south-1`
- stack `request-tracker`
- frontend bucket `mindful-engineer-ui-676910385583-ap-south-1`
- CloudFront distribution `E1R57NLMGRKNEV`

## Quick local run

```bash
npm install
npm run dev
```

Then create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Set:

```bash
VITE_API_BASE_URL=https://YOUR_LAMBDA_FUNCTION_URL
```

## Deploy backend (Lambda + DynamoDB)

Prerequisites:

- AWS CLI configured (`aws configure`)
- AWS SAM CLI installed

Build + deploy:

```bash
npm run sam:build
npm run sam:deploy
```

When prompted in guided deploy:

- Stack name: `request-tracker`
- Region: `ap-south-1` (recommended for India)
- Parameter `AllowedOrigins`: `https://mindful-engineer.in,https://www.mindful-engineer.in,http://localhost:5173,http://127.0.0.1:5173`

After deploy, note output `ApiBaseUrl`.

## Deploy frontend (S3 + CloudFront)

### 1) Build frontend with API URL

```bash
VITE_API_BASE_URL=https://YOUR_LAMBDA_FUNCTION_URL npm run build
```

### 2) Create S3 bucket for static site

Use a globally unique bucket name, for example:

```bash
aws s3 mb s3://mindful-engineer-ui-prod
```

Upload files:

```bash
aws s3 sync dist/ s3://mindful-engineer-ui-prod --delete
```

### 3) Create ACM certificate (us-east-1)

CloudFront requires ACM cert in `us-east-1`.

Request cert for:

- `mindful-engineer.in`
- `www.mindful-engineer.in`

Validate via DNS records in Route 53.

### 4) Create CloudFront distribution

- Origin: S3 bucket (`mindful-engineer-ui-prod`)
- Alternate domain names:
  - `mindful-engineer.in`
  - `www.mindful-engineer.in`
- Attach ACM certificate
- Default root object: `index.html`
- Add custom error response:
  - 404 -> `/index.html` (HTTP 200) for SPA routing

### 5) Point Route 53 domain

Create A/AAAA alias records:

- `mindful-engineer.in` -> CloudFront distribution
- `www.mindful-engineer.in` -> CloudFront distribution

## Cost optimization defaults already included

- No always-on compute
- DynamoDB on-demand billing
- TTL on raw events (~30 days retention)
- Pre-aggregated day/week/month counters for cheap reads
- Polling every 15s for live dashboard (lighter than WebSockets)

## API endpoints

- `POST /api/collect`
- `GET /api/stats`
- `GET /api/requests?limit=100`
- `GET /api/costs`
- `GET /api/health`

## Notes

- IP geolocation is approximate and can be affected by VPN/proxy/ISP routing.
- Cost data comes from AWS Cost Explorer and is service-level billing data, not per individual resource IDs.
- If you expect very high traffic, add CloudFront in front of Lambda URL or move API to API Gateway for rate limiting controls.
