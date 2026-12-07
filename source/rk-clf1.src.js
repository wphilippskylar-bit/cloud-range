/* Cloud Range — AWS Certified Cloud Practitioner (CLF-C02), Domains 1–2, rebuilt by official task statement.
   Domain 1 Cloud Concepts (24%), Domain 2 Security and Compliance (30%). Original sections via SEC() + new teaching,
   callouts, quick checks and paired labs. AWS CLI labs are simulated; outputs are realistic but fictional. */
(function () {
  var RK = window.RK, P = RK.P, M = RK.M, O = RK.O, C = RK.C, T = RK.T, TR = 'aws';
  function pro(t) { return '<div class="callout pro"><b class="k">On the job</b>' + t + '</div>'; }
  function trap(t) { return '<div class="callout trap"><b class="k">Exam trap</b>' + t + '</div>'; }
  var CLI = { shell: 'bash', prompt: 'phil@cloudshell:~$' };

  // ---------- Domain 1 labs ----------
  M('clf-value', 'Name the cloud advantage', '1.1 lab',
    'AWS lists six advantages of cloud computing. Match each situation to the one it shows.', ['Trade fixed expense for variable expense', 'Benefit from massive economies of scale', 'Stop guessing capacity', 'Increase speed and agility', 'Stop spending money running and maintaining data centers', 'Go global in minutes'],
    [['A startup pays only for the servers it used this month instead of buying hardware up front', 'Trade fixed expense for variable expense', 'Capex becomes opex.'],
     ['Prices drop because AWS buys hardware for millions of customers', 'Benefit from massive economies of scale', 'Aggregated usage lowers unit cost.'],
     ['A retailer scales up for Black Friday and back down in January', 'Stop guessing capacity', 'No more over- or under-provisioning.'],
     ['Developers launch a test environment in minutes instead of waiting weeks for hardware', 'Increase speed and agility', 'Experiment cheaply and fast.'],
     ['The company closes its server room and moves staff to product work', 'Stop spending money running and maintaining data centers', 'Undifferentiated heavy lifting goes away.'],
     ['A game company deploys to Europe and Asia the same afternoon', 'Go global in minutes', 'Regions worldwide, a few clicks away.']],
    'Learn the six in AWS wording — the exam often quotes them almost word for word.');
  M('clf-elastic', 'HA, elasticity or agility?', '1.1 lab',
    'Match each scenario to the cloud benefit it demonstrates.', ['High availability', 'Elasticity', 'Agility', 'Global reach', 'Speed of deployment'],
    [['The app keeps running when one data center in a Region fails', 'High availability', 'Spread across Availability Zones.'],
     ['Servers are added automatically as traffic grows and removed as it falls', 'Elasticity', 'Capacity follows demand.'],
     ['A team tries three product ideas in a week and throws two away cheaply', 'Agility', 'Low cost of experimentation.'],
     ['Users in Australia get low latency from a nearby Region and edge locations', 'Global reach', 'Infrastructure close to users.'],
     ['A complete environment is built from a template in 15 minutes', 'Speed of deployment', 'Automation and on-demand resources.']],
    'Elasticity = automatic up AND down. High availability = keeps working through failures. Agility = speed of change.');
  M('clf-pillar', 'Which Well-Architected pillar?', '1.2 lab',
    'Match each practice to the Well-Architected pillar it belongs to.', ['Operational excellence', 'Security', 'Reliability', 'Performance efficiency', 'Cost optimization', 'Sustainability'],
    [['Run deployments as code and learn from every operational failure', 'Operational excellence', 'Operations as code, small reversible changes.'],
     ['Enable traceability and apply security at every layer', 'Security', 'Identity, detection, data protection.'],
     ['Automatically recover from failure and test recovery procedures', 'Reliability', 'Recover and scale to meet demand.'],
     ['Use serverless and pick the right instance type for the workload', 'Performance efficiency', 'Use resources efficiently as demand changes.'],
     ['Turn off idle resources and pay only for what you use', 'Cost optimization', 'Avoid unnecessary cost.'],
     ['Maximise utilisation and choose Regions with lower carbon intensity', 'Sustainability', 'Minimise environmental impact.']],
    'Six pillars: operational excellence, security, reliability, performance efficiency, cost optimization, sustainability.');
  M('clf-caf', 'AWS CAF perspectives and benefits', '1.3 lab',
    'Match each item to the AWS Cloud Adoption Framework perspective (or benefit) it describes.', ['Business', 'People', 'Governance', 'Platform', 'Security', 'Operations', 'Reduced business risk', 'Improved ESG performance'],
    [['Make sure cloud investments speed up business outcomes', 'Business', 'Strategy, product and portfolio.'],
     ['Training and culture change so staff can work in the cloud', 'People', 'Bridges technology and business.'],
     ['Manage risk, compliance and cloud spending with a program office', 'Governance', 'Orchestrate initiatives and benefits.'],
     ['Build an enterprise-grade, scalable hybrid cloud platform', 'Platform', 'Architecture and engineering.'],
     ['Confidentiality, integrity and availability of data and workloads', 'Security', 'Identity, threat detection, incident response.'],
     ['Deliver cloud services at the level the business agreed', 'Operations', 'Monitoring, incident, change management.'],
     ['Better reliability and security lower the chance of costly outages', 'Reduced business risk', 'One of the four CAF benefits.'],
     ['Lower carbon footprint by using efficient shared infrastructure', 'Improved ESG performance', 'Environmental, social and governance.']],
    'Six perspectives (Business, People, Governance, Platform, Security, Operations); four benefits (reduced business risk, improved ESG performance, increased revenue, increased operational efficiency).');
  M('clf-7rs', 'Pick the migration strategy', '1.3 lab',
    'Pick the migration strategy (one of the 7 Rs) or tool for each case.', ['Rehost', 'Replatform', 'Refactor', 'Repurchase', 'Retire', 'Retain', 'Relocate', 'AWS DMS (database replication)', 'AWS Snowball'],
    [['Lift and shift 200 VMs to EC2 with no code changes', 'Rehost', 'Fastest path; AWS Application Migration Service does this.'],
     ['Move a self-managed MySQL server to Amazon RDS during the move', 'Replatform', 'Lift, tinker and shift.'],
     ['Rewrite a monolith into serverless microservices', 'Refactor', 'Re-architect for cloud-native benefits.'],
     ['Replace an on-premises CRM with a SaaS product', 'Repurchase', 'Drop and shop.'],
     ['Switch off an app nobody has used for a year', 'Retire', 'Cheapest migration is no migration.'],
     ['Keep a mainframe on premises for now because of a pending contract', 'Retain', 'Revisit later.'],
     ['Move a whole VMware environment to VMware Cloud on AWS as-is', 'Relocate', 'Hypervisor-level move.'],
     ['Keep the source database online and replicate changes to AWS until cut-over', 'AWS DMS (database replication)', 'Minimal downtime.'],
     ['Ship 80 TB of archives when the network link would take months', 'AWS Snowball', 'Physical data transfer device.']],
    'Rehost = as-is; replatform = small optimisations; refactor = rewrite. DMS for databases, Snow Family for huge offline data.');
  C('clf-tco', 'On-premises vs cloud cost', '1.4 lab',
    'A company runs 10 servers on premises. Each server costs $9,000 to buy and lasts 3 years; power, cooling and data-center space add $1,500 per server per year. In AWS, equivalent capacity costs $280 per server per month. Work out the yearly figures.',
    [['On-premises hardware per year for all 10 servers (purchase spread over 3 years)', 30000, '$30,000', '10 × $9,000 ÷ 3.'],
     ['On-premises power, cooling and space per year', 15000, '$15,000', '10 × $1,500.'],
     ['Total on-premises cost per year', 45000, '$45,000', 'Hardware + facilities. Staff time would make the gap bigger.'],
     ['AWS cost per year for 10 servers', 33600, '$33,600', '10 × $280 × 12.'],
     ['Yearly saving by moving to AWS', 11400, '$11,400', '$45,000 − $33,600, before rightsizing or Savings Plans.']],
    'Fixed, up-front costs (hardware, facilities) become variable monthly costs — and rightsizing or turning things off saves more.', ['Divide the purchase price by the 3-year life.', 'Annual AWS = monthly × 12 × servers.']);
  T('clf-rightsize', 'Rightsize an over-provisioned server', '1.4 lab · AWS CLI',
    'Ticket: finance says the reporting server costs too much. Check its CPU use and the rightsizing recommendation, then stop the test copy nobody uses. (Simulated AWS CloudShell.)',
    CLI,
    [{ t: 'Confirm which account and identity your CLI is using.', accept: [/^aws sts get-caller-identity$/], show: 'aws sts get-caller-identity', hint: 'aws sts get-caller-identity', out: '{\n  "UserId": "AIDAEXAMPLE7PHIL",\n  "Account": "111122223333",\n  "Arn": "arn:aws:iam::111122223333:user/phil"\n}', why: 'Always confirm the account before changing anything.' },
     { t: 'List EC2 rightsizing recommendations from AWS Compute Optimizer.', accept: [/^aws compute-optimizer get-ec2-instance-recommendations$/], show: 'aws compute-optimizer get-ec2-instance-recommendations', hint: 'aws compute-optimizer get-ec2-instance-recommendations', out: '{\n  "instanceRecommendations": [{\n    "instanceArn": "arn:aws:ec2:us-east-1:111122223333:instance/i-0report",\n    "currentInstanceType": "m5.4xlarge",\n    "finding": "OVER_PROVISIONED",\n    "utilizationMetrics": [{"name": "CPU", "statistic": "MAXIMUM", "value": 11.0}],\n    "recommendationOptions": [{"instanceType": "m5.large", "rank": 1}]\n  }]\n}', ask: { q: 'Which instance type does Compute Optimizer recommend?', accept: ['m5.large'], why: 'Peak CPU 11% on a 16-vCPU server: m5.large fits and costs a fraction.' }, why: 'Rightsizing = matching instance size to real usage.' },
     { t: 'Stop the unused test instance i-0reporttest.', accept: [/^aws ec2 stop-instances --instance-ids i-0reporttest$/], show: 'aws ec2 stop-instances --instance-ids i-0reporttest', hint: 'aws ec2 stop-instances --instance-ids <id>', out: '{\n  "StoppingInstances": [{"InstanceId": "i-0reporttest", "CurrentState": {"Name": "stopping"}, "PreviousState": {"Name": "running"}}]\n}', why: 'Stopped instances stop accruing compute charges (EBS storage still bills).' }],
    'Measure, rightsize, and turn off what is idle — automation makes this repeatable.', ['aws sts get-caller-identity', 'aws compute-optimizer get-ec2-instance-recommendations', 'aws ec2 stop-instances --instance-ids …']);
  T('clf-d1-wrap', 'Cloud concepts shift', 'Domain 1 combined · AWS CLI',
    'A manager asks three quick questions before approving a migration. Answer them from CloudShell. No hints in the tasks.',
    CLI,
    [{ t: 'List the Regions enabled for this account (just their names).', accept: [/^aws ec2 describe-regions( --query ["']?Regions\[\]\.RegionName["']?)?( --output (text|table|json))?$/], show: 'aws ec2 describe-regions --query "Regions[].RegionName" --output text', hint: 'aws ec2 describe-regions', out: 'us-east-1  us-east-2  us-west-2  eu-west-1  eu-central-1  ap-southeast-2  ap-northeast-1', ask: { q: 'Which Region in the list is in Australia (Sydney)?', accept: ['ap-southeast-2'], why: 'Global reach: deploy close to users in minutes.' }, why: 'Regions are independent geographic areas.' },
     { t: 'Show this month\'s cost so far, grouped by service, from Cost Explorer (start 2026-12-01, end 2026-12-08, monthly granularity, metric UnblendedCost).', accept: [/^aws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-08 --granularity MONTHLY --metrics (UnblendedCost|"UnblendedCost") --group-by Type=DIMENSION,Key=SERVICE$/], show: 'aws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-08 --granularity MONTHLY --metrics UnblendedCost --group-by Type=DIMENSION,Key=SERVICE', hint: 'aws ce get-cost-and-usage --time-period … --granularity MONTHLY --metrics UnblendedCost --group-by Type=DIMENSION,Key=SERVICE', out: '"Groups": [\n  {"Keys": ["Amazon Elastic Compute Cloud - Compute"], "Metrics": {"UnblendedCost": {"Amount": "412.18"}}},\n  {"Keys": ["Amazon Simple Storage Service"], "Metrics": {"UnblendedCost": {"Amount": "38.40"}}},\n  {"Keys": ["Amazon Relational Database Service"], "Metrics": {"UnblendedCost": {"Amount": "96.02"}}}\n]', ask: { q: 'Which service costs the most so far?', accept: ['ec2', 'amazon ec2', 'elastic compute cloud', 'amazon elastic compute cloud', 'amazon elastic compute cloud - compute'], why: 'Compute is usually the biggest line — the first place to rightsize.' }, why: 'Variable expense you can see daily.' },
     { t: 'The manager asks which Well-Architected pillar "turn off idle test servers at night" belongs to. Run the reminder command: echo the pillar name in lower case with spaces.', accept: [/^echo ["']?cost optimization["']?$/], show: 'echo "cost optimization"', hint: 'echo "…"', out: 'cost optimization', why: 'Cost optimization: pay only for what you use.' }],
    'Regions for global reach, Cost Explorer for variable spend, and the pillars as a shared vocabulary.', ['describe-regions', 'ce get-cost-and-usage', 'pillar names']);

  // ---------- Domain 2 labs ----------
  M('clf-srm', 'Who is responsible?', '2.1 lab',
    'For each task, decide who is responsible under the shared responsibility model.', ['AWS', 'Customer', 'Shared'],
    [['Physical security of the data centers', 'AWS', 'Security OF the cloud.'],
     ['Patching the guest operating system on an EC2 instance', 'Customer', 'IaaS: you own the OS.'],
     ['Patching the database engine of an Amazon RDS instance', 'AWS', 'Managed service: AWS patches the engine (you choose the maintenance window).'],
     ['Configuring security groups and network ACLs', 'Customer', 'Security IN the cloud.'],
     ['Encrypting customer data stored in Amazon S3', 'Customer', 'You choose and manage encryption settings.'],
     ['Patch management, configuration management and awareness training', 'Shared', 'AWS does its side; you do yours.'],
     ['Maintaining the servers and runtime that run your AWS Lambda functions', 'AWS', 'Serverless: AWS runs the infrastructure and runtime.'],
     ['The code inside your Lambda function and its IAM permissions', 'Customer', 'Your code, your permissions.']],
    'The more managed the service (EC2 → RDS → Lambda), the more AWS takes on — but data, identities and access are always yours.');
  T('clf-audit', 'Who changed that? Logs and compliance', '2.2 lab · AWS CLI',
    'Ticket: an S3 bucket was made public last night. Find who did it, check whether it is now compliant, and confirm encryption. (Simulated AWS CloudShell.)',
    CLI,
    [{ t: 'Look up CloudTrail events named PutBucketPolicy.', accept: [/^aws cloudtrail lookup-events --lookup-attributes AttributeKey=EventName,AttributeValue=PutBucketPolicy$/], show: 'aws cloudtrail lookup-events --lookup-attributes AttributeKey=EventName,AttributeValue=PutBucketPolicy', hint: 'aws cloudtrail lookup-events --lookup-attributes AttributeKey=EventName,AttributeValue=<name>', out: '{\n  "Events": [{\n    "EventName": "PutBucketPolicy",\n    "EventTime": "2026-12-06T23:41:07Z",\n    "Username": "dev-temp",\n    "Resources": [{"ResourceName": "acme-reports"}]\n  }]\n}', ask: { q: 'Which IAM user changed the bucket policy?', accept: ['dev-temp'], why: 'CloudTrail records who called which API, when and from where.' }, why: 'Auditing with AWS CloudTrail.' },
     { t: 'Check the AWS Config rule s3-bucket-public-read-prohibited for compliance.', accept: [/^aws configservice describe-compliance-by-config-rule --config-rule-names s3-bucket-public-read-prohibited$/], show: 'aws configservice describe-compliance-by-config-rule --config-rule-names s3-bucket-public-read-prohibited', hint: 'aws configservice describe-compliance-by-config-rule --config-rule-names <rule>', out: '{\n  "ComplianceByConfigRules": [{\n    "ConfigRuleName": "s3-bucket-public-read-prohibited",\n    "Compliance": {"ComplianceType": "NON_COMPLIANT"}\n  }]\n}', ask: { q: 'What is the compliance status?', accept: ['non_compliant', 'noncompliant', 'non-compliant', 'non compliant'], why: 'AWS Config tracks resource configuration and evaluates it against rules.' }, why: 'Continuous compliance with AWS Config.' },
     { t: 'Confirm the bucket acme-reports has default encryption at rest.', accept: [/^aws s3api get-bucket-encryption --bucket acme-reports$/], show: 'aws s3api get-bucket-encryption --bucket acme-reports', hint: 'aws s3api get-bucket-encryption --bucket <name>', out: '{\n  "ServerSideEncryptionConfiguration": {"Rules": [{"ApplyServerSideEncryptionByDefault": {"SSEAlgorithm": "aws:kms"}}]}\n}', ask: { q: 'Which service manages the encryption key (aws:kms)?', accept: ['kms', 'aws kms', 'key management service', 'aws key management service'], why: 'AWS KMS manages encryption keys; encryption at rest protects stored data.' }, why: 'Encryption at rest.' }],
    'CloudTrail = who did what (API audit). Config = what changed and is it compliant. KMS = keys for encryption at rest; TLS protects data in transit.', ['cloudtrail lookup-events', 'configservice describe-compliance-by-config-rule', 's3api get-bucket-encryption']);
  M('clf-govern', 'Find the right governance tool', '2.2 lab',
    'Pick the AWS service or resource for each governance and compliance need.', ['AWS Artifact', 'Amazon CloudWatch', 'AWS CloudTrail', 'AWS Config', 'Amazon GuardDuty', 'Amazon Inspector', 'AWS Security Hub', 'IAM access reports'],
    [['Download the SOC 2 report and sign a business associate agreement', 'AWS Artifact', 'Compliance reports and agreements.'],
     ['Alarm when CPU stays above 80% for ten minutes', 'Amazon CloudWatch', 'Metrics, logs and alarms.'],
     ['Record every API call made in the account', 'AWS CloudTrail', 'Audit trail.'],
     ['See the configuration history of a security group and whether it meets a rule', 'AWS Config', 'Configuration recorder + rules.'],
     ['Detect an EC2 instance talking to a known crypto-mining domain', 'Amazon GuardDuty', 'Intelligent threat detection.'],
     ['Scan EC2 instances and container images for software vulnerabilities', 'Amazon Inspector', 'Automated vulnerability management.'],
     ['One dashboard of security findings and best-practice checks across accounts', 'AWS Security Hub', 'Aggregates findings.'],
     ['List IAM users with old passwords and unused access keys', 'IAM access reports', 'Credential report and last-accessed data.']],
    'Monitoring (CloudWatch), auditing (CloudTrail, Config), reporting (access reports, Artifact), detection (GuardDuty, Inspector, Security Hub).');
  T('clf-iam', 'Set up least-privilege access', '2.3 lab · AWS CLI',
    'Ticket: new analyst Maria needs read-only access to S3 reports. Create a group with a managed policy, add her to it, and check the account root user is protected. (Simulated AWS CloudShell.)',
    CLI,
    [{ t: 'Create an IAM group named Analysts.', accept: [/^aws iam create-group --group-name Analysts$/], show: 'aws iam create-group --group-name Analysts', hint: 'aws iam create-group --group-name <name>', out: '{\n  "Group": {"GroupName": "Analysts", "Arn": "arn:aws:iam::111122223333:group/Analysts"}\n}', why: 'Permissions go on groups, not on individual users.' },
     { t: 'Attach the AWS managed policy AmazonS3ReadOnlyAccess to the group.', accept: [/^aws iam attach-group-policy --group-name Analysts --policy-arn arn:aws:iam::aws:policy\/AmazonS3ReadOnlyAccess$/], show: 'aws iam attach-group-policy --group-name Analysts --policy-arn arn:aws:iam::aws:policy/AmazonS3ReadOnlyAccess', hint: 'aws iam attach-group-policy --group-name … --policy-arn arn:aws:iam::aws:policy/<Policy>', out: '', ask: { q: 'Is AmazonS3ReadOnlyAccess an AWS managed policy or a customer managed policy?', accept: ['aws managed', 'aws managed policy', 'aws-managed', 'managed by aws'], why: 'AWS managed policies are maintained by AWS; customer managed policies are ones you write.' }, why: 'Least privilege: read-only, only S3.' },
     { t: 'Create the user maria and add her to Analysts (create the user first).', accept: [/^aws iam create-user --user-name maria$/], show: 'aws iam create-user --user-name maria', hint: 'aws iam create-user --user-name <name>', out: '{\n  "User": {"UserName": "maria", "Arn": "arn:aws:iam::111122223333:user/maria"}\n}', why: 'Individual identity for accountability.' },
     { t: 'Now add maria to the Analysts group.', accept: [/^aws iam add-user-to-group --user-name maria --group-name Analysts$/, /^aws iam add-user-to-group --group-name Analysts --user-name maria$/], show: 'aws iam add-user-to-group --user-name maria --group-name Analysts', hint: 'aws iam add-user-to-group --user-name … --group-name …', out: '', why: 'She inherits the group\'s permissions.' },
     { t: 'Check the account summary to see whether the root user has MFA enabled.', accept: [/^aws iam get-account-summary$/], show: 'aws iam get-account-summary', hint: 'aws iam get-account-summary', out: '{\n  "SummaryMap": {"AccountMFAEnabled": 1, "AccountAccessKeysPresent": 0, "Users": 14, "Groups": 5}\n}', ask: { q: 'Does the root user have access keys (AccountAccessKeysPresent)?', accept: ['no', '0', 'none'], why: 'Good: root has MFA and no access keys. Never create root access keys.' }, why: 'Protect the root user.' }],
    'Groups + managed policies + individual users = least privilege you can audit. Root: MFA on, no access keys, used only for root-only tasks.', ['create-group', 'attach-group-policy', 'create-user', 'add-user-to-group', 'get-account-summary']);
  M('clf-auth', 'Authentication and credentials', '2.3 lab',
    'Pick the feature or service for each access need.', ['MFA', 'IAM Identity Center', 'Cross-account IAM role', 'AWS Secrets Manager', 'AWS Systems Manager Parameter Store', 'Password policy', 'Root user only', 'Federation'],
    [['Require a code from a phone app in addition to the password', 'MFA', 'Multi-factor authentication.'],
     ['One sign-in portal for workforce users across many AWS accounts', 'IAM Identity Center', 'Successor to AWS SSO.'],
     ['Let an auditor in another AWS account read logs without a new IAM user', 'Cross-account IAM role', 'Temporary credentials via sts:AssumeRole.'],
     ['Store and automatically rotate a database password', 'AWS Secrets Manager', 'Built-in rotation.'],
     ['Store configuration values and simple secrets for applications', 'AWS Systems Manager Parameter Store', 'Hierarchical parameters, optional encryption.'],
     ['Force 14-character passwords with rotation for IAM users', 'Password policy', 'Account-level IAM setting.'],
     ['Close the AWS account or change the account\'s support plan', 'Root user only', 'Root-only tasks.'],
     ['Employees sign in with their existing corporate Microsoft Entra ID credentials', 'Federation', 'External identity provider via SAML/OIDC.']],
    'Prefer temporary credentials (roles, Identity Center) over long-lived access keys, and keep secrets out of code.');
  M('clf-secsvc', 'Pick the security service', '2.4 lab',
    'Pick the AWS security service or resource for each need.', ['AWS WAF', 'AWS Shield', 'AWS Firewall Manager', 'Amazon GuardDuty', 'Amazon Macie', 'AWS Trusted Advisor', 'AWS Marketplace', 'AWS Security Blog'],
    [['Block SQL injection and cross-site scripting at the application layer', 'AWS WAF', 'Web application firewall (layer 7).'],
     ['Protect a public website from DDoS attacks', 'AWS Shield', 'Shield Standard is automatic and free; Advanced adds more.'],
     ['Apply the same WAF and security group rules across every account in an organization', 'AWS Firewall Manager', 'Central rule management.'],
     ['Continuous threat detection from CloudTrail, VPC Flow Logs and DNS logs', 'Amazon GuardDuty', 'Managed threat detection.'],
     ['Find credit card numbers and personal data sitting in S3 buckets', 'Amazon Macie', 'Sensitive data discovery.'],
     ['Check for open security groups, no root MFA and other risky settings', 'AWS Trusted Advisor', 'Best-practice checks incl. security.'],
     ['Buy a third-party next-generation firewall image', 'AWS Marketplace', 'Third-party security products.'],
     ['Read AWS announcements and guidance about new security features', 'AWS Security Blog', 'Security information resources.']],
    'WAF = layer 7 rules; Shield = DDoS; Firewall Manager = central policy; GuardDuty = threats; Macie = sensitive data; Trusted Advisor = best-practice checks.');
  T('clf-d2-wrap', 'Security and compliance shift', 'Domain 2 combined · AWS CLI',
    'Monday security review. No hints in the tasks.',
    CLI,
    [{ t: 'List current GuardDuty findings for detector 12abc34d567e8fa901bc2d34e56789f0.', accept: [/^aws guardduty list-findings --detector-id 12abc34d567e8fa901bc2d34e56789f0$/], show: 'aws guardduty list-findings --detector-id 12abc34d567e8fa901bc2d34e56789f0', hint: 'aws guardduty list-findings --detector-id <id>', out: '{\n  "FindingIds": ["7ab4c1…", "91de02…"]\n}', ask: { q: 'How many findings are listed?', accept: ['2', 'two'], why: 'Next: get-findings to read them, then respond.' }, why: 'Threat detection.' },
     { t: 'Generate the IAM credential report (step 1 of 2).', accept: [/^aws iam generate-credential-report$/], show: 'aws iam generate-credential-report', hint: 'aws iam generate-credential-report', out: '{\n  "State": "COMPLETE"\n}', why: 'An access report listing every user\'s password and key status.' },
     { t: 'Download the credential report (step 2 of 2).', accept: [/^aws iam get-credential-report$/], show: 'aws iam get-credential-report', hint: 'aws iam get-credential-report', out: 'user,password_enabled,password_last_used,mfa_active,access_key_1_active,access_key_1_last_used_date\nmaria,true,2026-12-05,true,false,N/A\nold-svc,false,N/A,false,true,2025-03-02', ask: { q: 'Which user has an active access key that has not been used since March 2025?', accept: ['old-svc'], why: 'Deactivate unused keys — least privilege applies to credentials too.' }, why: 'Reporting with access reports.' },
     { t: 'Deactivate old-svc\'s access key AKIAEXAMPLEOLD01.', accept: [/^aws iam update-access-key --user-name old-svc --access-key-id AKIAEXAMPLEOLD01 --status Inactive$/, /^aws iam update-access-key --access-key-id AKIAEXAMPLEOLD01 --status Inactive --user-name old-svc$/], show: 'aws iam update-access-key --user-name old-svc --access-key-id AKIAEXAMPLEOLD01 --status Inactive', hint: 'aws iam update-access-key --user-name … --access-key-id … --status Inactive', out: '', why: 'Inactive first, delete after confirming nothing breaks.' }],
    'Detect (GuardDuty), report (credential report), remediate (deactivate unused keys).', ['guardduty list-findings', 'generate/get-credential-report', 'update-access-key']);

  // ================= Domain 1 · Cloud Concepts =================
  RK.add({ track: TR, id: '1.1', dom: 1, short: 'Benefits of the AWS Cloud', title: 'Define the benefits of the AWS Cloud',
    goal: 'Explain the value proposition of the AWS Cloud, the benefits of its global infrastructure, and the advantages of high availability, elasticity and agility.',
    kw: /\b(advantage|benefit|value proposition|economies of scale|guessing capacity|variable expense|go global|agility|elastic|high availab|speed of deployment)/,
    parts: [
      P('Value proposition and the six advantages', 'Explain what the cloud is and name AWS\'s six advantages of cloud computing.',
        SEC('a01', [0, 1]) + pro("When you pitch a migration, translate these advantages into the business's language: \"no $90,000 hardware refresh next year\" lands better than \"variable expense\".") + trap("The exam uses AWS's exact phrases. \"Trade fixed expense for variable expense\" and \"stop guessing capacity\" are answers; \"cheaper servers\" usually is not."),
        [['Which is one of AWS\'s six advantages of cloud computing?', 'Stop guessing capacity', ['Own your hardware', 'Pay up front for three years', 'Fixed monthly cost'], 'Scale with demand.'],
         ['Paying only for what you use each month instead of buying servers up front is…', 'Trading fixed expense for variable expense', ['Economies of scale', 'High availability', 'Data sovereignty'], 'Capex → opex.']],
        'clf-value'),
      P('Global infrastructure, high availability, elasticity and agility', 'Describe how global infrastructure, high availability, elasticity and agility benefit a business.',
        '<h3>Why the global infrastructure matters</h3><p>AWS runs <b>Regions</b> around the world, each made of several isolated <b>Availability Zones</b>, plus hundreds of <b>edge locations</b>. That gives two business benefits the exam names directly: <b>speed of deployment</b> (a new environment in minutes, not a hardware purchase cycle) and <b>global reach</b> (run close to customers anywhere).</p><h3>Three words not to mix up</h3><p><b>High availability</b> means the system keeps working when a component fails — for example, servers spread over two Availability Zones behind a load balancer. <b>Elasticity</b> means capacity grows <em>and shrinks</em> automatically with demand, so you are not paying for idle peak capacity. <b>Agility</b> means the organisation can try, change and discard things quickly and cheaply because resources are available on demand.</p>' +
        pro("Elasticity is also a cost story: Auto Scaling that shrinks at night can cut a web tier's bill by a third without anyone noticing a difference.") + trap("Scalability is the ability to grow; elasticity is growing and shrinking automatically. If the question mentions scaling back down, the answer is elasticity."),
        [['Capacity that automatically grows and shrinks with demand is…', 'Elasticity', ['High availability', 'Durability', 'Agility'], 'Up and down.'],
         ['An app spread across two Availability Zones survives one failing. Which benefit?', 'High availability', ['Elasticity', 'Economies of scale', 'Agility'], 'No single point of failure.']],
        'clf-elastic')
    ],
    wrap: { recap: ['Six advantages: variable expense, economies of scale, stop guessing capacity, speed and agility, no data centers to run, go global in minutes.', 'Global infrastructure → speed of deployment and global reach.', 'High availability = survives failures (multiple AZs).', 'Elasticity = automatic up and down; agility = fast, cheap experimentation.'], lab: 'd-awssvc' } });

  RK.add({ track: TR, id: '1.2', dom: 1, short: 'Well-Architected design principles', title: 'Identify design principles of the AWS Cloud',
    goal: 'Describe the AWS Well-Architected Framework, its six pillars and their design principles, and tell the pillars apart.',
    kw: /\b(well-architected|pillar|operational excellence|reliability|performance efficiency|cost optimi|sustainab|design principle)/,
    parts: [
      P('The six pillars', 'Name the six pillars of the AWS Well-Architected Framework and what each one is for.',
        SEC('a01', [6]) + '<p>The <b>Well-Architected Tool</b> in the console walks a team through questions for each pillar and produces a list of high and medium risks to fix. Reviews are free and are often run before a big launch or migration.</p>' +
        pro("Use the pillars as a checklist in design reviews. Asking \"what is our reliability story?\" and \"what will this cost at 10× traffic?\" catches expensive mistakes early.") + trap("Sustainability is the sixth pillar (added in 2021). Older study material lists only five."),
        [['How many pillars does the Well-Architected Framework have?', 'Six', ['Four', 'Five', 'Seven'], 'Including sustainability.'],
         ['Which pillar focuses on recovering from failures and meeting demand?', 'Reliability', ['Security', 'Cost optimization', 'Operational excellence'], 'Recover and scale.']],
        'awx-pillars'),
      P('Design principles and telling the pillars apart', 'Apply the cloud design principles and identify which pillar a practice belongs to.',
        SEC('a01', [7, 9]) + pro("When two pillars seem to apply, ask what the practice is mainly protecting: money (cost), data and access (security), uptime (reliability), speed (performance) or the way the team works (operational excellence).") + trap("\"Perform operations as code\" and \"make frequent, small, reversible changes\" are operational excellence principles, not reliability."),
        [['"Perform operations as code" belongs to which pillar?', 'Operational excellence', ['Reliability', 'Security', 'Performance efficiency'], 'How you run workloads.'],
         ['Choosing a Region partly for its lower carbon intensity supports which pillar?', 'Sustainability', ['Performance efficiency', 'Cost optimization', 'Reliability'], 'Environmental impact.']],
        'clf-pillar')
    ],
    wrap: { recap: ['Six pillars: operational excellence, security, reliability, performance efficiency, cost optimization, sustainability.', 'Well-Architected Tool = free self-review that lists risks.', 'Operations as code and small reversible changes = operational excellence.', 'Pick the pillar by what the practice protects: process, data, uptime, speed, money, planet.'], lab: null } });

  RK.add({ track: TR, id: '1.3', dom: 1, short: 'Migration to the AWS Cloud', title: 'Understand the benefits of and strategies for migration to the AWS Cloud',
    goal: 'Describe the AWS Cloud Adoption Framework, its perspectives and benefits, cloud adoption strategies and resources, and choose an appropriate migration strategy.',
    kw: /\b(migrat|caf|cloud adoption|rehost|replatform|refactor|repurchase|retire|retain|relocate|7 rs|snowball|snow family|dms|database replication|application migration service)/,
    parts: [
      P('The Cloud Adoption Framework (AWS CAF)', 'Name the AWS CAF perspectives and the business benefits the CAF targets.',
        SEC('a01', [8]) + '<h3>Perspectives and benefits</h3><p>The <b>AWS Cloud Adoption Framework (AWS CAF)</b> organises a migration into six <b>perspectives</b>. Business, People and Governance are the business-side capabilities; Platform, Security and Operations are the technical ones. AWS says a well-run adoption delivers four <b>benefits</b>: <b>reduced business risk</b>, <b>improved environmental, social and governance (ESG) performance</b>, <b>increased revenue</b> and <b>increased operational efficiency</b>.</p><p>Resources that support the journey include AWS Prescriptive Guidance, the Migration Acceleration Program (MAP), AWS Partners and AWS Professional Services.</p>' +
        pro("Most failed migrations fail on the People and Governance perspectives — untrained staff and no cost ownership — not on the technology.") + trap("The CAF perspectives are not the Well-Architected pillars. \"People\" and \"Governance\" are CAF; \"reliability\" and \"cost optimization\" are pillars."),
        [['Which is an AWS CAF perspective?', 'People', ['Reliability', 'Sustainability', 'Elasticity'], 'Business, People, Governance, Platform, Security, Operations.'],
         ['Which is one of the four AWS CAF benefits?', 'Improved ESG performance', ['Unlimited free tier', 'No shared responsibility', 'Guaranteed lower latency'], 'Plus reduced risk, revenue, operational efficiency.']],
        'clf-caf'),
      P('Migration strategies and tools', 'Choose a migration strategy (the 7 Rs) and the right migration tool for a scenario.',
        '<h3>The 7 Rs</h3><p><b>Retire</b> what nobody needs; <b>retain</b> what cannot move yet; <b>rehost</b> (lift and shift) as-is to EC2; <b>relocate</b> at the hypervisor level, such as VMware Cloud on AWS; <b>repurchase</b> by switching to SaaS; <b>replatform</b> with small optimisations such as moving a database to Amazon RDS; and <b>refactor</b> (re-architect) for cloud-native designs such as serverless.</p><h3>Tools to match</h3><p><b>AWS Application Migration Service</b> automates rehosting servers. <b>AWS Database Migration Service (DMS)</b> moves databases with continuous <b>database replication</b>, so the source stays online until cut-over, and the <b>AWS Schema Conversion Tool</b> converts schemas between engines. The <b>AWS Snow Family</b> (for example <b>AWS Snowball</b>) ships data on physical devices when the network is too slow. <b>AWS Migration Hub</b> tracks the whole program.</p>' +
        pro("Start with a portfolio inventory and tag each application with one R. Retiring 10–20% of applications is common and makes the rest of the migration cheaper.") + trap("Replatform changes the platform a little (self-managed DB → RDS) without rewriting code. Refactor means changing the application's architecture."),
        [['Moving 200 VMs to EC2 unchanged is which strategy?', 'Rehost', ['Refactor', 'Repurchase', 'Retire'], 'Lift and shift.'],
         ['80 TB must move but the network would take months. Which service?', 'AWS Snowball', ['AWS DMS', 'Amazon CloudFront', 'AWS Direct Connect only'], 'Physical transfer.']],
        'clf-7rs')
    ],
    wrap: { recap: ['CAF perspectives: Business, People, Governance (business) + Platform, Security, Operations (technical).', 'CAF benefits: reduced business risk, improved ESG performance, increased revenue, increased operational efficiency.', '7 Rs: retire, retain, rehost, relocate, repurchase, replatform, refactor.', 'Tools: Application Migration Service (rehost), DMS + SCT (databases, replication), Snow Family (offline bulk data).'], lab: null } });

  RK.add({ track: TR, id: '1.4', dom: 1, short: 'Cloud economics', title: 'Understand concepts of cloud economics',
    goal: 'Compare fixed and variable costs, list on-premises costs, compare licensing strategies, and explain rightsizing, automation and economies of scale.',
    kw: /\b(cloud economics|fixed cost|variable cost|capex|opex|capital expen|operational expen|on-premises cost|tco|total cost of ownership|byol|licens|rightsiz|economies of scale|automation)/,
    parts: [
      P('Fixed vs variable costs and the true cost of on-premises', 'Compare fixed and variable costs and list the costs of running an on-premises environment.',
        '<p><b>Cloud economics</b> compares what IT really costs on premises with what the same capability costs in AWS.</p><h3>Where on-premises money goes</h3><p>On-premises IT is mostly <b>fixed cost</b>: servers, storage and network gear bought up front (capital expenditure), plus data-center space, power, cooling, physical security, hardware maintenance contracts and the staff time to rack, patch and replace equipment. You pay for peak capacity all year, even when it sits idle.</p><p>The cloud turns most of that into <b>variable cost</b> (operational expenditure): you pay per hour, per GB or per request, and the bill follows usage. <b>Economies of scale</b> mean AWS\'s unit prices fall as its total usage grows. Cost savings of moving to the cloud come from not over-provisioning, not maintaining facilities, and paying less per unit.</p>' +
        pro("A fair total cost of ownership (TCO) comparison includes staff time, facilities and refresh cycles, not just server prices. Leave those out and on-premises always looks cheaper than it is.") + trap("Variable cost is not automatically lower cost. A server left running 24/7 at On-Demand prices can cost more than owning one — the savings come from matching capacity to demand."),
        [['Buying servers up front for a data center is an example of…', 'Fixed (capital) expense', ['Variable expense', 'Economies of scale', 'Rightsizing'], 'Paid regardless of use.'],
         ['Which is a cost of an on-premises environment that largely disappears in AWS?', 'Power and cooling for a server room', ['Data transfer out to the internet', 'Application licences you bring', 'Your application code'], 'Facilities costs.']],
        'clf-tco'),
      P('Licensing, rightsizing and automation', 'Compare licensing strategies, explain rightsizing, and describe the cost benefits of automation.',
        '<h3>Licensing</h3><p>With <b>licence-included</b> pricing (for example, a Windows Server or SQL Server instance), the licence cost is built into the hourly price. With <b>Bring Your Own License (BYOL)</b>, you use licences you already own — sometimes on <b>Dedicated Hosts</b> when the licence is tied to physical cores or sockets. BYOL can save money if you already paid for the licences; licence-included is simpler and flexible.</p><h3>Rightsizing and automation</h3><p><b>Rightsizing</b> means matching instance types and sizes to real usage — tools like AWS Compute Optimizer and Cost Explorer recommend smaller or different instances. <b>Automation</b> (infrastructure as code, scheduled start/stop, Auto Scaling) cuts cost and errors: environments are created only when needed, identical every time, and turned off when idle.</p>' +
        pro("Turning development environments off outside working hours (about 60 of 168 hours a week in use) saves roughly 60% of their compute bill — one of the easiest wins in any account.") + trap("Rightsizing is a continuous process, not a one-time event. Usage changes, and so should instance sizes."),
        [['Using Windows Server licences the company already owns on EC2 is…', 'Bring Your Own License (BYOL)', ['Licence included', 'Spot pricing', 'Savings Plans'], 'Reuse existing licences.'],
         ['Changing an m5.4xlarge that peaks at 11% CPU to an m5.large is…', 'Rightsizing', ['Refactoring', 'Rehosting', 'Scaling out'], 'Match size to usage.']],
        'clf-rightsize')
    ],
    wrap: { recap: ['On-premises = mostly fixed costs: hardware, facilities, power, cooling, staff, refresh cycles.', 'Cloud = variable costs + economies of scale; savings come from matching capacity to demand.', 'Licence included vs BYOL (sometimes on Dedicated Hosts).', 'Rightsizing and automation (schedules, IaC, Auto Scaling) are ongoing cost levers.'], lab: 'clf-d1-wrap' } });

  // ================= Domain 2 · Security and Compliance =================
  RK.add({ track: TR, id: '2.1', dom: 2, short: 'Shared responsibility model', title: 'Understand the AWS shared responsibility model',
    goal: 'Recognise the components of the shared responsibility model, describe what AWS, the customer and both are responsible for, and explain how responsibility shifts by service.',
    kw: /\b(shared responsibility|security of the cloud|security in the cloud|responsib)/,
    parts: [
      P('Security OF the cloud vs IN the cloud', 'Describe AWS responsibilities, customer responsibilities and shared controls.',
        SEC('a03', [0]) + '<p><b>Shared controls</b> apply to both sides in their own context: <b>patch management</b> (AWS patches its infrastructure; you patch your guest OS and applications), <b>configuration management</b> (AWS configures its devices; you configure your OS, databases and applications) and <b>awareness and training</b> (AWS trains its staff; you train yours).</p>' +
        pro("When an auditor asks \"who patches this?\", answer per service. A clear responsibility matrix for each service you use saves weeks in a compliance audit.") + trap("Customer data is always the customer's responsibility, in every service. AWS never takes over your data classification, encryption choices or access permissions."),
        [['Who is responsible for physical security of AWS data centers?', 'AWS', ['The customer', 'Shared equally', 'The AWS Partner'], 'Security OF the cloud.'],
         ['Which is a shared control?', 'Patch management', ['Physical security', 'Customer data classification', 'Hypervisor maintenance'], 'Each side patches its own layer.']],
        'awx-shared'),
      P('How responsibility shifts by service', 'Explain how responsibilities change between Amazon EC2, Amazon RDS and AWS Lambda.',
        '<h3>EC2 → RDS → Lambda</h3><p>AWS responsibilities and customer responsibilities shift with the service you choose. With <b>Amazon EC2</b> (infrastructure as a service) you manage the guest operating system and its patches, installed software, security groups and data. With <b>Amazon RDS</b> (a managed database) AWS patches the OS and the database engine and handles backups and hardware; you manage database users, network access, encryption settings and your data. With <b>AWS Lambda</b> (serverless) AWS runs the servers, OS and runtime; you are responsible for your function code, its IAM permissions and the data it handles.</p><p>The pattern: the more managed the service, the more of the stack AWS operates — but identities, access and data always stay with you.</p>' +
        pro("Moving a workload from EC2 to a managed service is often justified by security alone: fewer things for your team to patch means fewer missed patches.") + trap("On RDS you cannot patch the OS yourself — AWS does it. On EC2, nobody but you will patch the guest OS."),
        [['Who patches the guest OS of an EC2 instance?', 'The customer', ['AWS', 'Nobody — it is automatic', 'The instance vendor'], 'IaaS.'],
         ['On AWS Lambda, what remains the customer\'s responsibility?', 'Function code and its IAM permissions', ['The runtime servers', 'The operating system', 'Physical hosts'], 'Serverless shifts the rest to AWS.']],
        'clf-srm')
    ],
    wrap: { recap: ['AWS: security OF the cloud — facilities, hardware, network, virtualisation, managed-service infrastructure.', 'Customer: security IN the cloud — data, identities, access, OS on EC2, network configuration, encryption choices.', 'Shared controls: patch management, configuration management, awareness and training.', 'Responsibility shifts with the service: EC2 (most yours) → RDS → Lambda (least yours).'], lab: null } });

  RK.add({ track: TR, id: '2.2', dom: 2, short: 'Security, governance & compliance concepts', title: 'Understand AWS Cloud security, governance and compliance concepts',
    goal: 'Find compliance information, understand compliance needs, secure resources with AWS security services, choose encryption options, and use logging and monitoring for governance.',
    kw: /\b(complian|artifact|governance|encrypt|kms|in transit|at rest|cloudtrail|config\b|aws config|cloudwatch|log|inspector|security hub|guardduty|shield|audit)/,
    parts: [
      P('Compliance information and encryption', 'Find AWS compliance information and choose encryption in transit and at rest.',
        SEC('a03', [3]) + '<h3>Compliance information</h3><p><b>AWS Artifact</b> is the self-service portal for AWS compliance reports (SOC, PCI DSS, ISO) and agreements such as a HIPAA business associate addendum. Compliance needs vary by <b>geographic location</b> (data residency laws like GDPR) and by <b>industry</b> (healthcare, finance, government — for example, AWS GovCloud (US) for regulated US government workloads). Not every AWS service is in scope for every compliance program, so check the service list before you build.</p><h3>Encryption</h3><p><b>Encryption in transit</b> protects data moving over networks (TLS, often with certificates from AWS Certificate Manager). <b>Encryption at rest</b> protects stored data (S3, EBS, RDS) using keys managed in <b>AWS Key Management Service (KMS)</b>. Encryption is a benefit of cloud security: most services make it a checkbox.</p>' +
        pro("Turn on default encryption for S3 buckets and EBS volumes account-wide. It costs almost nothing and removes a whole class of audit findings.") + trap("AWS being compliant (for example, PCI DSS) does not make your workload compliant. You must configure your part correctly."),
        [['Where do you download AWS\'s SOC 2 and PCI DSS reports?', 'AWS Artifact', ['AWS Config', 'AWS Trusted Advisor', 'Amazon Inspector'], 'Compliance reports portal.'],
         ['TLS on a website protects data…', 'In transit', ['At rest', 'In memory only', 'In backups'], 'Moving over the network.']],
        'clf-govern'),
      P('Securing resources, logging and governance services', 'Describe how customers secure resources and where security logs are captured.',
        '<h3>Securing resources</h3><p><b>Amazon Inspector</b> scans EC2, container images and Lambda for vulnerabilities. <b>Amazon GuardDuty</b> detects threats from CloudTrail, VPC Flow Logs and DNS logs. <b>AWS Security Hub</b> collects findings and best-practice checks in one place. <b>AWS Shield</b> protects against DDoS attacks.</p><h3>Logs and governance</h3><p>Monitor with <b>Amazon CloudWatch</b> (metrics, logs, alarms). Audit with <b>AWS CloudTrail</b> (every API call: who, what, when, from where) and <b>AWS Config</b> (resource configuration history and compliance rules). Report with <b>access reports</b> such as the IAM credential report and last-accessed information. Security logs also live in VPC Flow Logs and S3 server access logs, usually collected in a central, locked-down log account.</p>' +
        pro("Send CloudTrail from every account to one S3 bucket in a separate log-archive account. An attacker who compromises a workload account then cannot delete the evidence.") + trap("CloudTrail answers \"who called which API?\"; Config answers \"what did this resource look like, and is it compliant?\". Questions often hinge on that difference."),
        [['Which service records who made an API call and when?', 'AWS CloudTrail', ['Amazon CloudWatch', 'AWS Config', 'Amazon Inspector'], 'API audit log.'],
         ['Which service scans EC2 instances for software vulnerabilities?', 'Amazon Inspector', ['Amazon GuardDuty', 'AWS Shield', 'AWS Artifact'], 'Vulnerability management.']],
        'clf-audit')
    ],
    wrap: { recap: ['AWS Artifact: compliance reports and agreements; requirements vary by location, industry and service.', 'Encryption in transit (TLS/ACM) and at rest (KMS keys).', 'Inspector (vulnerabilities), GuardDuty (threats), Security Hub (findings), Shield (DDoS).', 'CloudWatch monitors, CloudTrail audits API calls, Config tracks configuration and compliance, access reports show credentials.'], lab: null } });

  RK.add({ track: TR, id: '2.3', dom: 2, short: 'Access management', title: 'Identify AWS access management capabilities',
    goal: 'Use IAM users, groups, roles and policies with least privilege, protect the root user, store credentials safely, and identify authentication and identity-management options.',
    kw: /\b(iam|identity and access|root user|least privilege|mfa|multi-factor|access key|password policy|identity center|federat|secrets manager|systems manager|role|policy|policies|credential)/,
    parts: [
      P('IAM, least privilege and the root user', 'Define users, groups, roles and policies under least privilege and protect the root user.',
        SEC('a03', [1]) + '<h3>The root user</h3><p>The root user is the email address that created the account and has unrestricted access. Protect it: enable MFA, delete or never create root access keys, and use it only for <b>root-only tasks</b> such as changing account settings (name, email, root password), closing the account, changing the AWS Support plan and restoring IAM permissions when every admin is locked out. Daily work uses IAM identities.</p><p><b>Managed policies</b> come in two kinds: AWS managed (written and updated by AWS) and customer managed (written by you, reusable). <b>Inline policies</b> are embedded in one identity and are rarely the best choice.</p>' +
        pro("Grant permissions to groups or roles, never directly to users. When someone changes jobs you move them between groups instead of editing policies.") + trap("The root user cannot be restricted by IAM policies in its own account (only by organization-level SCPs). That is exactly why it must be locked away with MFA."),
        [['Which task can only the root user perform?', 'Close the AWS account', ['Create an IAM group', 'Launch an EC2 instance', 'Read CloudTrail logs'], 'Root-only task.'],
         ['Granting only the permissions needed for a job is the principle of…', 'Least privilege', ['Defense in depth', 'Separation of duties', 'Zero trust only'], 'Minimum necessary access.']],
        'clf-iam'),
      P('Authentication, credentials and identity types', 'Identify authentication methods, credential storage options and federated identity.',
        '<h3>Authentication</h3><p><b>Multi-factor authentication (MFA)</b> adds a second factor to passwords. <b>IAM Identity Center</b> gives workforce users one sign-in for many accounts and applications. <b>Cross-account IAM roles</b> let identities in one account assume temporary credentials in another. Roles also give EC2 instances and Lambda functions credentials without storing keys.</p><h3>Credentials</h3><p>Use an account <b>password policy</b> for IAM users, rotate or avoid long-term <b>access keys</b>, and keep application secrets in <b>AWS Secrets Manager</b> (with automatic rotation) or <b>AWS Systems Manager Parameter Store</b> — never in code.</p><h3>Types of identity management</h3><p>IAM users are local identities; <b>federated</b> identities sign in with an existing identity provider (Microsoft Entra ID, Okta, Google) through SAML or OIDC and receive temporary AWS credentials.</p>' +
        pro("An access key committed to GitHub is usually abused within minutes. Use roles for workloads and Identity Center for people, and the problem largely disappears.") + trap("Secrets Manager rotates secrets automatically; Parameter Store stores parameters (and SecureString secrets) but does not provide built-in rotation."),
        [['Best way to give an EC2 application permission to read S3?', 'Attach an IAM role to the instance', ['Store an access key in the code', 'Use the root user\'s keys', 'Create an IAM user per server'], 'Temporary credentials.'],
         ['Which service stores and automatically rotates database passwords?', 'AWS Secrets Manager', ['AWS Artifact', 'Amazon Macie', 'IAM password policy'], 'Built-in rotation.']],
        'clf-auth')
    ],
    wrap: { recap: ['Users, groups, roles, policies (AWS managed, customer managed, inline) — grant least privilege via groups and roles.', 'Root user: MFA, no access keys, only for root-only tasks (account settings, closing the account, support plan).', 'Authentication: MFA, IAM Identity Center, cross-account roles; federated identities via SAML/OIDC.', 'Credentials: password policies, minimal access keys, Secrets Manager (rotation) or Parameter Store.'], lab: 'c-aws-iam' } });

  RK.add({ track: TR, id: '2.4', dom: 2, short: 'Security components & resources', title: 'Identify components and resources for security',
    goal: 'Describe AWS security features and services, know that third-party security products are in AWS Marketplace, find AWS security information, and use Trusted Advisor to identify issues.',
    kw: /\b(waf|firewall manager|shield|guardduty|macie|detective|trusted advisor|marketplace|security center|security blog|knowledge center|security service)/,
    parts: [
      P('Security services and features', 'Describe what AWS WAF, Firewall Manager, Shield, GuardDuty and related services do.',
        SEC('a03', [2]) + pro("A common baseline for a new account: GuardDuty and Security Hub on in every Region, CloudTrail to a central bucket, default encryption on, and Shield Standard (automatic) in front of public endpoints.") + trap("AWS Shield Standard is automatic and free for all customers; Shield Advanced is a paid subscription with extra DDoS protection and response support."),
        [['Which service blocks SQL injection at the application layer?', 'AWS WAF', ['AWS Shield', 'Amazon GuardDuty', 'Security groups'], 'Web application firewall.'],
         ['Which service centrally manages WAF and security group rules across an organization?', 'AWS Firewall Manager', ['AWS Config', 'Amazon Inspector', 'AWS Artifact'], 'Central policy.']],
        'clf-secsvc'),
      P('Security information, Marketplace and Trusted Advisor', 'Find AWS security documentation, third-party security products and automated best-practice checks.',
        SEC('a03', [5]) + '<h3>Where to look</h3><p>AWS publishes security information on the <b>AWS Security Center</b>, the <b>AWS Security Blog</b> and the <b>AWS Knowledge Center</b>, plus security documentation for every service. Third-party firewalls, endpoint protection and SIEM tools are available in <b>AWS Marketplace</b>. <b>AWS Trusted Advisor</b> runs automated checks — including security checks such as open security groups, MFA on the root account and exposed access keys — and recommends fixes.</p>' +
        pro("Review Trusted Advisor's security checks monthly and track them like tickets. They are low-effort fixes that close real attack paths.") + trap("Trusted Advisor gives best-practice recommendations; it does not detect active attacks. That is GuardDuty."),
        [['Where would you buy a third-party next-generation firewall to run on AWS?', 'AWS Marketplace', ['AWS Artifact', 'AWS Knowledge Center', 'AWS Organizations'], 'Third-party products.'],
         ['Which service flags security groups open to 0.0.0.0/0 on sensitive ports as a best-practice check?', 'AWS Trusted Advisor', ['Amazon Macie', 'AWS CloudTrail', 'AWS Artifact'], 'Automated checks.']],
        'clf-d2-wrap')
    ],
    wrap: { recap: ['AWS WAF (layer 7), Shield (DDoS: Standard free, Advanced paid), Firewall Manager (central rules), GuardDuty (threats), Macie (sensitive data in S3).', 'Third-party security products: AWS Marketplace.', 'Security information: Security Center, Security Blog, Knowledge Center, service documentation.', 'Trusted Advisor: automated best-practice checks, including security.'], lab: null } });

  RK.extra(TR, '1.2', [
    ['Which free AWS tool reviews a workload against the six pillars?', 'AWS Well-Architected Tool', ['AWS Artifact', 'AWS Pricing Calculator', 'Amazon Inspector'], 'Self-review in the console.'],
    ['"Stop guessing capacity" and "automatically recover from failure" relate most to which pillar?', 'Reliability', ['Security', 'Sustainability', 'Cost optimization'], 'Meet demand, recover from failure.'],
    ['Encrypting data at rest and enabling traceability belong to which pillar?', 'Security', ['Reliability', 'Operational excellence', 'Performance efficiency'], 'Protect data and systems.'],
    ['Using managed services so you can focus on the product supports which pillar most?', 'Performance efficiency', ['Security', 'Sustainability', 'Reliability'], 'Democratize advanced technologies.']
  ]);
  RK.extra(TR, '1.4', [
    ['Which tool estimates the cost of an architecture before you build it?', 'AWS Pricing Calculator', ['AWS Cost Explorer', 'AWS Budgets', 'AWS Artifact'], 'Estimates.'],
    ['Why do AWS prices tend to fall over time?', 'Economies of scale', ['Fixed expense', 'Rightsizing', 'Licence included pricing'], 'Aggregated usage.'],
    ['Licences tied to physical cores often require which EC2 option for BYOL?', 'Dedicated Hosts', ['Spot Instances', 'Lambda', 'Savings Plans only'], 'Visibility into sockets and cores.'],
    ['Which is a benefit of automation in the cloud?', 'Consistent, repeatable environments with fewer errors', ['Higher fixed costs', 'More manual approvals', 'Larger instance sizes'], 'IaC and schedules.']
  ]);
  RK.extra(TR, '2.4', [
    ['Which service discovers sensitive personal data stored in Amazon S3?', 'Amazon Macie', ['Amazon GuardDuty', 'AWS WAF', 'AWS Shield'], 'Data discovery.'],
    ['Shield Standard is…', 'Automatic and included at no extra cost', ['A paid subscription', 'Only for EC2', 'A vulnerability scanner'], 'Advanced is paid.'],
    ['Which resource publishes AWS security bulletins and guidance?', 'AWS Security Center / Security Blog', ['AWS Marketplace', 'AWS Budgets', 'AWS Organizations'], 'Official security information.'],
    ['Which service helps investigate the root cause of a security finding by linking related events?', 'Amazon Detective', ['AWS Artifact', 'AWS Pricing Calculator', 'Amazon Lex'], 'Investigation graphs.']
  ]);
  RK.extra(TR, '2.1', [
    ['On Amazon S3, who decides whether a bucket is public?', 'The customer', ['AWS', 'Nobody — S3 is always private', 'AWS Support'], 'Access configuration is yours.'],
    ['Who maintains the hypervisor that runs EC2 instances?', 'AWS', ['The customer', 'Shared', 'The OS vendor'], 'Virtualisation layer.'],
    ['Awareness and training is which type of control?', 'Shared', ['AWS only', 'Customer only', 'Inherited only'], 'Each trains its own people.'],
    ['Which service shifts the most security responsibility to AWS?', 'AWS Lambda', ['Amazon EC2', 'Amazon EC2 with Dedicated Hosts', 'On-premises servers'], 'Serverless.']
  ]);
})();
