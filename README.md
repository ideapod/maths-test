# Maths Test

A weekly times tables test app. Set a countdown timer, answer 25 randomised multiplication questions (1–12 × 1–12) via multiple choice, then review your score and any wrong answers.

Live at: **https://d1o07tz02qdzt7.cloudfront.net**

---

## Using the app

1. **Home** — shows your last 10 test results. Tap **Start Test** to begin.
2. **Set the timer** — choose 30 sec, 1 min, or 1:30, or dial in a custom time with the ▲▼ controls.
3. **The test** — 25 questions, one at a time. Pick the right answer from four buttons before the timer runs out. Progress dots at the top turn green (correct) or red (wrong) as you go.
4. **Results** — see your percentage, time used, and a full list of any wrong answers with the correct answer shown so you can learn from them.

Each test guarantees every times table (1–12) appears at least twice, so you'll always practise the hard ones.

---

## Development

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run lint
```

No backend — the app is a static SPA. Results are stored in the browser's `localStorage`.

---

## AWS deployment

The app is hosted on S3 + CloudFront, managed with Terraform.

### Prerequisites

- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html) configured (`aws configure`)
- [Terraform](https://developer.hashicorp.com/terraform/install) ≥ 1.7
- Node.js ≥ 18

### First-time setup

**1. Create the Terraform state bucket**

```bash
aws s3 mb s3://maths-test-tfstate --region ap-southeast-2
```

**2. Provision the infrastructure**

```bash
cd infra
terraform init
terraform apply
```

This creates:
- An S3 bucket for the built frontend files (private, CloudFront-only access)
- A CloudFront distribution (HTTPS, SPA routing, price class 100)

**3. Deploy the frontend**

```bash
cd ..
./scripts/deploy_frontend.sh
```

The script builds the React app, syncs it to S3, and invalidates the CloudFront cache. The live URL is printed at the end.

### Subsequent deploys

```bash
./scripts/deploy_frontend.sh
```

That's it — build, upload, and cache invalidation in one step.

### Tear down

```bash
cd infra
terraform destroy
aws s3 rb s3://maths-test-tfstate --force
```

---

## Planned features

- Shared results store so parents can review scores from a separate device
- Parent/child accounts with an invite flow
