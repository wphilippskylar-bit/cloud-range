/* Cloud Range — AWS Certified Cloud Practitioner (CLF-C02), Domains 3–4, rebuilt by official task statement.
   Domain 3 Cloud Technology and Services (34%), Domain 4 Billing, Pricing, and Support (12%).
   AWS CLI labs are simulated; outputs are realistic but fictional. */
(function () {
  var RK = window.RK, P = RK.P, M = RK.M, O = RK.O, C = RK.C, T = RK.T, TR = 'aws';
  function pro(t) { return '<div class="callout pro"><b class="k">On the job</b>' + t + '</div>'; }
  function trap(t) { return '<div class="callout trap"><b class="k">Exam trap</b>' + t + '</div>'; }
  var CLI = { shell: 'bash', prompt: 'phil@cloudshell:~$' };

  // ---------- Domain 3 labs ----------
  T('clf-access', 'Console, CLI or IaC?', '3.1 lab · AWS CLI',
    'Ticket: a developer needs the same three-tier test stack in three Regions, every sprint. Check your CLI access, deploy the stack from the team\'s CloudFormation template, and confirm it. (Simulated AWS CloudShell.)',
    CLI,
    [{ t: 'Show which Region and output format the CLI is configured with.', accept: [/^aws configure list$/], show: 'aws configure list', hint: 'aws configure list', out: '      Name                    Value             Type    Location\n   profile                <not set>             None    None\naccess_key     ****************WXYZ   iam-role\n    region                us-east-1      env    AWS_REGION', ask: { q: 'Which Region is the CLI using?', accept: ['us-east-1'], why: 'CloudShell picks up the console Region; credentials come from your role, not stored keys.' }, why: 'Programmatic access depends on credentials and a Region.' },
     { t: 'Deploy template test-stack.yaml as stack sprint-test (it creates IAM roles, so acknowledge CAPABILITY_IAM).', accept: [/^aws cloudformation deploy --template-file test-stack\.yaml --stack-name sprint-test --capabilities CAPABILITY_IAM$/, /^aws cloudformation deploy --stack-name sprint-test --template-file test-stack\.yaml --capabilities CAPABILITY_IAM$/], show: 'aws cloudformation deploy --template-file test-stack.yaml --stack-name sprint-test --capabilities CAPABILITY_IAM', hint: 'aws cloudformation deploy --template-file … --stack-name … --capabilities CAPABILITY_IAM', out: 'Waiting for changeset to be created..\nWaiting for stack create/update to complete\nSuccessfully created/updated stack - sprint-test', why: 'Infrastructure as code: repeatable, reviewable, identical every time.' },
     { t: 'Check the stack status.', accept: [/^aws cloudformation describe-stacks --stack-name sprint-test$/], show: 'aws cloudformation describe-stacks --stack-name sprint-test', hint: 'aws cloudformation describe-stacks --stack-name …', out: '{\n  "Stacks": [{"StackName": "sprint-test", "StackStatus": "CREATE_COMPLETE", "Outputs": [{"OutputKey": "WebUrl", "OutputValue": "http://sprint-test-alb-123.us-east-1.elb.amazonaws.com"}]}]\n}', ask: { q: 'What is the stack status?', accept: ['create_complete', 'create complete'], why: 'Run the same command with --region eu-west-1 to repeat it in another Region.' }, why: 'Repeatable process instead of one-time console clicks.' }],
    'Console for one-off exploration, CLI/SDK for scripts, infrastructure as code (CloudFormation, CDK) for anything you repeat.', ['aws configure list', 'aws cloudformation deploy …', 'aws cloudformation describe-stacks …']);
  T('clf-geo', 'Regions, AZs and edge locations', '3.2 lab · AWS CLI',
    'Ticket: plan a highly available web app in us-east-1 with a disaster-recovery copy elsewhere. Explore the infrastructure. (Simulated AWS CloudShell.)',
    CLI,
    [{ t: 'List the Availability Zones in the current Region (us-east-1).', accept: [/^aws ec2 describe-availability-zones( --region us-east-1)?$/], show: 'aws ec2 describe-availability-zones', hint: 'aws ec2 describe-availability-zones', out: '{\n  "AvailabilityZones": [\n    {"ZoneName": "us-east-1a", "State": "available"}, {"ZoneName": "us-east-1b", "State": "available"},\n    {"ZoneName": "us-east-1c", "State": "available"}, {"ZoneName": "us-east-1d", "State": "available"},\n    {"ZoneName": "us-east-1e", "State": "available"}, {"ZoneName": "us-east-1f", "State": "available"}\n  ]\n}', ask: { q: 'What is the minimum number of AZs you should use for high availability?', accept: ['2', 'two'], why: 'Two or more AZs — they are isolated, so one failing does not take down the app.' }, why: 'AZs are separate data-center groups with independent power and networking.' },
     { t: 'List the Availability Zones in us-west-2, the planned disaster-recovery Region.', accept: [/^aws ec2 describe-availability-zones --region us-west-2$/], show: 'aws ec2 describe-availability-zones --region us-west-2', hint: '--region us-west-2', out: '{\n  "AvailabilityZones": [{"ZoneName": "us-west-2a"}, {"ZoneName": "us-west-2b"}, {"ZoneName": "us-west-2c"}, {"ZoneName": "us-west-2d"}]\n}', why: 'Multiple Regions for disaster recovery and business continuity.' },
     { t: 'List CloudFront distributions to see what is already cached at edge locations.', accept: [/^aws cloudfront list-distributions$/], show: 'aws cloudfront list-distributions', hint: 'aws cloudfront list-distributions', out: '{\n  "DistributionList": {"Items": [{"Id": "E2EXAMPLE", "DomainName": "d111111abcdef8.cloudfront.net", "Origins": {"Items": [{"DomainName": "acme-site.s3.amazonaws.com"}]}}]}\n}', ask: { q: 'What is the origin of the existing distribution (bucket domain)?', accept: ['acme-site.s3.amazonaws.com', 'acme-site'], why: 'Edge locations cache content from the origin close to users.' }, why: 'Edge locations lower latency for end users.' }],
    'Region → several isolated AZs → spread across AZs for HA; second Region for DR, sovereignty or latency; edge locations (CloudFront, Global Accelerator) for speed.', ['describe-availability-zones', '--region', 'cloudfront list-distributions']);
  M('clf-compute', 'Pick the compute option', '3.3 lab',
    'Pick the compute service or instance family for each workload.', ['Compute optimized (C family)', 'Memory optimized (R family)', 'Storage optimized (I family)', 'General purpose (M/T family)', 'Amazon ECS', 'Amazon EKS', 'AWS Fargate', 'AWS Lambda', 'Elastic Load Balancing', 'Amazon EC2 Auto Scaling'],
    [['Batch video encoding that needs lots of CPU', 'Compute optimized (C family)', 'High CPU-to-memory ratio.'],
     ['A large in-memory cache or database', 'Memory optimized (R family)', 'Lots of RAM.'],
     ['A data warehouse needing very fast local disk I/O', 'Storage optimized (I family)', 'High IOPS local storage.'],
     ['A small web server with balanced needs', 'General purpose (M/T family)', 'Balanced CPU and memory.'],
     ['Run Docker containers with AWS\'s own orchestrator', 'Amazon ECS', 'Elastic Container Service.'],
     ['Run containers on managed Kubernetes', 'Amazon EKS', 'Elastic Kubernetes Service.'],
     ['Run containers without managing any servers', 'AWS Fargate', 'Serverless compute for ECS/EKS.'],
     ['Run a function for 200 ms whenever a file lands in S3', 'AWS Lambda', 'Event-driven serverless.'],
     ['Spread incoming traffic across healthy instances', 'Elastic Load Balancing', 'Load balancer.'],
     ['Add instances when CPU is high and remove them when it is low', 'Amazon EC2 Auto Scaling', 'Elasticity.']],
    'Instance families by bottleneck; containers via ECS or EKS (on EC2 or Fargate); events via Lambda; ELB + Auto Scaling for elastic, available fleets.');
  M('clf-db', 'Pick the database', '3.4 lab',
    'Pick the database service or migration tool for each need.', ['Amazon RDS', 'Amazon Aurora', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Database on EC2', 'AWS DMS', 'AWS SCT'],
    [['A managed PostgreSQL database for an order system', 'Amazon RDS', 'Managed relational.'],
     ['MySQL-compatible relational database with higher performance and storage that grows automatically', 'Amazon Aurora', 'Cloud-native relational.'],
     ['Millisecond key-value lookups at any scale for a shopping cart', 'Amazon DynamoDB', 'Serverless NoSQL.'],
     ['Cache frequent queries in memory to take load off the database', 'Amazon ElastiCache', 'In-memory (Redis-compatible / Memcached).'],
     ['An old database version that needs OS-level access AWS managed services do not allow', 'Database on EC2', 'You manage everything.'],
     ['Move an Oracle database to AWS with minimal downtime', 'AWS DMS', 'Database Migration Service.'],
     ['Convert an Oracle schema and code to PostgreSQL', 'AWS SCT', 'Schema Conversion Tool.']],
    'Managed databases remove patching and backups from your list; use EC2 only when you need control managed services do not give.');
  T('clf-vpc', 'Explore a VPC', '3.5 lab · AWS CLI',
    'Ticket: a new contractor asks how the production network is laid out. Show the VPC, its subnets, the security group on the web servers and the DNS zone. (Simulated AWS CloudShell.)',
    CLI,
    [{ t: 'List the VPCs.', accept: [/^aws ec2 describe-vpcs$/], show: 'aws ec2 describe-vpcs', hint: 'aws ec2 describe-vpcs', out: '{\n  "Vpcs": [{"VpcId": "vpc-0prod", "CidrBlock": "10.20.0.0/16", "Tags": [{"Key": "Name", "Value": "prod"}]}]\n}', ask: { q: 'What CIDR block does the prod VPC use?', accept: ['10.20.0.0/16'], why: 'A VPC is your private, isolated network in a Region.' }, why: 'Virtual Private Cloud.' },
     { t: 'List the subnets in vpc-0prod.', accept: [/^aws ec2 describe-subnets --filters ["']?Name=vpc-id,Values=vpc-0prod["']?$/], show: 'aws ec2 describe-subnets --filters Name=vpc-id,Values=vpc-0prod', hint: 'aws ec2 describe-subnets --filters Name=vpc-id,Values=<vpc>', out: '{\n  "Subnets": [\n    {"SubnetId": "subnet-pub-a", "CidrBlock": "10.20.1.0/24", "AvailabilityZone": "us-east-1a", "MapPublicIpOnLaunch": true},\n    {"SubnetId": "subnet-pub-b", "CidrBlock": "10.20.2.0/24", "AvailabilityZone": "us-east-1b", "MapPublicIpOnLaunch": true},\n    {"SubnetId": "subnet-app-a", "CidrBlock": "10.20.11.0/24", "AvailabilityZone": "us-east-1a", "MapPublicIpOnLaunch": false}\n  ]\n}', ask: { q: 'How many subnets are public (MapPublicIpOnLaunch true)?', accept: ['2', 'two'], why: 'Public subnets route to an internet gateway; private ones do not.' }, why: 'Subnets live in one AZ each.' },
     { t: 'Show security group sg-0web.', accept: [/^aws ec2 describe-security-groups --group-ids sg-0web$/], show: 'aws ec2 describe-security-groups --group-ids sg-0web', hint: 'aws ec2 describe-security-groups --group-ids <id>', out: '{\n  "SecurityGroups": [{"GroupId": "sg-0web", "IpPermissions": [{"FromPort": 443, "ToPort": 443, "IpRanges": [{"CidrIp": "0.0.0.0/0"}]}]}]\n}', ask: { q: 'Which port is open to the internet?', accept: ['443'], why: 'Security groups are stateful instance-level firewalls; network ACLs are stateless subnet-level filters.' }, why: 'Security in a VPC.' },
     { t: 'List Route 53 hosted zones.', accept: [/^aws route53 list-hosted-zones$/], show: 'aws route53 list-hosted-zones', hint: 'aws route53 list-hosted-zones', out: '{\n  "HostedZones": [{"Name": "acme-example.com.", "Config": {"PrivateZone": false}}]\n}', why: 'Route 53 is AWS\'s DNS service (domain registration, routing, health checks).' }],
    'VPC → subnets (one AZ each; public or private) → gateways; security groups (stateful, instance) and network ACLs (stateless, subnet); Route 53 for DNS; VPN or Direct Connect to on-premises.', ['describe-vpcs', 'describe-subnets --filters …', 'describe-security-groups', 'route53 list-hosted-zones']);
  M('clf-net', 'Network pieces', '3.5 lab',
    'Pick the network component or service for each need.', ['Internet gateway', 'NAT gateway', 'Security group', 'Network ACL', 'Amazon Route 53', 'AWS Site-to-Site VPN', 'AWS Direct Connect', 'Amazon CloudFront'],
    [['Lets resources in a public subnet reach and be reached from the internet', 'Internet gateway', 'VPC ↔ internet.'],
     ['Lets private-subnet servers download patches without being reachable from the internet', 'NAT gateway', 'Outbound only.'],
     ['Stateful firewall attached to an instance', 'Security group', 'Allow rules only; return traffic automatic.'],
     ['Stateless allow/deny rules for a whole subnet', 'Network ACL', 'Evaluated in rule-number order.'],
     ['Route users to the healthy Region with DNS', 'Amazon Route 53', 'DNS + health checks + routing policies.'],
     ['Encrypted tunnel to the office over the internet, set up today', 'AWS Site-to-Site VPN', 'Quick, internet-based.'],
     ['Private, dedicated, consistent-bandwidth link from the data center', 'AWS Direct Connect', 'Not over the public internet.'],
     ['Cache website images at edge locations worldwide', 'Amazon CloudFront', 'CDN.']],
    'Gateways connect, security groups and NACLs filter, Route 53 resolves, VPN and Direct Connect link on-premises.');
  T('clf-s3', 'Storage classes and lifecycle', '3.6 lab · AWS CLI',
    'Ticket: logs in bucket acme-logs are kept 7 years but rarely read after 30 days. Check what is there, then apply the prepared lifecycle policy. (Simulated AWS CloudShell.)',
    CLI,
    [{ t: 'List objects under the 2026/ prefix in acme-logs.', accept: [/^aws s3 ls s3:\/\/acme-logs\/2026\/$/], show: 'aws s3 ls s3://acme-logs/2026/', hint: 'aws s3 ls s3://bucket/prefix/', out: '2026-11-30 23:59:01   41203311 app-2026-11-30.log.gz\n2026-12-01 23:59:02   40177102 app-2026-12-01.log.gz\n…', why: 'Object storage: files plus metadata, addressed by key.' },
     { t: 'Apply lifecycle.json to acme-logs.', accept: [/^aws s3api put-bucket-lifecycle-configuration --bucket acme-logs --lifecycle-configuration file:\/\/lifecycle\.json$/], show: 'aws s3api put-bucket-lifecycle-configuration --bucket acme-logs --lifecycle-configuration file://lifecycle.json', hint: 'aws s3api put-bucket-lifecycle-configuration --bucket … --lifecycle-configuration file://…', out: '', why: 'Lifecycle rules move or expire objects automatically.' },
     { t: 'Read back the lifecycle configuration.', accept: [/^aws s3api get-bucket-lifecycle-configuration --bucket acme-logs$/], show: 'aws s3api get-bucket-lifecycle-configuration --bucket acme-logs', hint: 'aws s3api get-bucket-lifecycle-configuration --bucket …', out: '{\n  "Rules": [{\n    "ID": "logs-tiering", "Status": "Enabled",\n    "Transitions": [{"Days": 30, "StorageClass": "STANDARD_IA"}, {"Days": 180, "StorageClass": "DEEP_ARCHIVE"}],\n    "Expiration": {"Days": 2555}\n  }]\n}', ask: { q: 'After how many days do objects move to S3 Glacier Deep Archive?', accept: ['180'], why: 'Cheapest archive class for data you almost never read; retrieval takes hours.' }, why: 'Storage classes trade price for retrieval speed.' }],
    'S3 classes: Standard → Standard-IA / One Zone-IA → Glacier Instant / Flexible / Deep Archive, or Intelligent-Tiering to automate it. Lifecycle rules do the moving and deleting.', ['s3 ls', 'put-bucket-lifecycle-configuration', 'get-bucket-lifecycle-configuration']);
  M('clf-storage', 'Pick the storage service', '3.6 lab',
    'Pick the storage service or feature for each need.', ['Amazon S3', 'S3 Glacier Deep Archive', 'S3 Intelligent-Tiering', 'Amazon EBS', 'Instance store', 'Amazon EFS', 'Amazon FSx', 'AWS Storage Gateway', 'AWS Backup'],
    [['Store millions of photos accessed over HTTPS', 'Amazon S3', 'Object storage.'],
     ['Keep compliance records 10 years at the lowest cost; retrieval within 12 hours is fine', 'S3 Glacier Deep Archive', 'Lowest-cost archive.'],
     ['Unknown access pattern — let AWS move objects between tiers automatically', 'S3 Intelligent-Tiering', 'Automatic tiering.'],
     ['A persistent disk attached to one EC2 instance', 'Amazon EBS', 'Block storage in one AZ.'],
     ['Very fast temporary scratch disk that is lost when the instance stops', 'Instance store', 'Ephemeral block storage.'],
     ['Shared file system for many Linux instances', 'Amazon EFS', 'Managed NFS.'],
     ['Windows file shares with Active Directory integration', 'Amazon FSx', 'FSx for Windows File Server (also Lustre, NetApp ONTAP, OpenZFS).'],
     ['On-premises servers use a local cache backed by cloud storage', 'AWS Storage Gateway', 'Hybrid cached file system.'],
     ['One policy that backs up EBS, RDS, EFS and DynamoDB across accounts', 'AWS Backup', 'Centralized backup.']],
    'Object (S3), block (EBS, instance store), file (EFS, FSx), hybrid (Storage Gateway), protection (AWS Backup, lifecycle rules).');
  M('clf-ai', 'AI/ML and analytics services', '3.7 lab',
    'Pick the AWS AI/ML or analytics service for each task.', ['Amazon SageMaker AI', 'Amazon Lex', 'Amazon Rekognition', 'Amazon Comprehend', 'Amazon Transcribe', 'Amazon Polly', 'Amazon Bedrock', 'Amazon Athena', 'Amazon Kinesis', 'AWS Glue', 'Amazon Quick'],
    [['Build, train and deploy your own machine-learning models', 'Amazon SageMaker AI', 'Full ML platform.'],
     ['A chatbot that understands typed or spoken requests', 'Amazon Lex', 'Conversational interfaces.'],
     ['Detect objects and faces in images and video', 'Amazon Rekognition', 'Computer vision.'],
     ['Find sentiment and key phrases in customer reviews', 'Amazon Comprehend', 'Natural language processing.'],
     ['Convert recorded calls to text', 'Amazon Transcribe', 'Speech to text.'],
     ['Read text aloud in a natural voice', 'Amazon Polly', 'Text to speech.'],
     ['Use foundation models through an API to build generative AI apps', 'Amazon Bedrock', 'Managed foundation models.'],
     ['Run SQL directly on files in S3 without loading them anywhere', 'Amazon Athena', 'Serverless query.'],
     ['Ingest and process clickstream data in real time', 'Amazon Kinesis', 'Streaming data.'],
     ['Discover, catalog and transform (ETL) data for analytics', 'AWS Glue', 'Serverless data integration.'],
     ['Business intelligence dashboards for managers', 'Amazon Quick', 'BI and dashboards (formerly sold as Amazon QuickSight).']],
    'SageMaker AI = build your own; the rest are ready-made AI services. Analytics: Kinesis ingests, Glue prepares, Athena queries, Quick visualises.');
  M('clf-other', 'Other in-scope services', '3.8 lab',
    'Pick the service for each need.', ['Amazon SNS', 'Amazon SQS', 'Amazon EventBridge', 'Amazon SES', 'Amazon Connect', 'AWS CodePipeline', 'AWS CodeBuild', 'AWS X-Ray', 'Amazon WorkSpaces', 'Amazon AppStream 2.0', 'AWS Amplify', 'AWS IoT Core'],
    [['Send a text and email to on-call staff when an alarm fires', 'Amazon SNS', 'Pub/sub notifications.'],
     ['Buffer orders in a queue so a slow worker never loses one', 'Amazon SQS', 'Message queue (decoupling).'],
     ['Route events from SaaS apps and AWS services to targets by rules', 'Amazon EventBridge', 'Event bus.'],
     ['Send marketing and transactional emails', 'Amazon SES', 'Email service.'],
     ['Run a cloud contact center for customer calls', 'Amazon Connect', 'Contact center.'],
     ['Automate build → test → deploy on every commit', 'AWS CodePipeline', 'CI/CD orchestration.'],
     ['Compile code and run unit tests in a managed build service', 'AWS CodeBuild', 'Build service.'],
     ['Trace a slow request across microservices', 'AWS X-Ray', 'Distributed tracing.'],
     ['Give remote staff a full persistent virtual desktop', 'Amazon WorkSpaces', 'Desktop as a service.'],
     ['Stream one desktop application to a browser', 'Amazon AppStream 2.0', 'Application streaming.'],
     ['Build and host a web or mobile front end with sign-in and APIs', 'AWS Amplify', 'Frontend web & mobile.'],
     ['Connect and manage millions of sensors and devices', 'AWS IoT Core', 'IoT.']],
    'SNS pushes, SQS queues, EventBridge routes events; SES emails, Connect calls; Code* services ship code, X-Ray traces it; WorkSpaces/AppStream deliver desktops/apps; Amplify fronts; IoT Core connects devices.');
  T('clf-d3-wrap', 'Technology shift', 'Domain 3 combined · AWS CLI',
    'First day on the cloud team: inventory what is running. No hints in the tasks.',
    CLI,
    [{ t: 'List running EC2 instances (filter instance-state-name=running).', accept: [/^aws ec2 describe-instances --filters ["']?Name=instance-state-name,Values=running["']?$/], show: 'aws ec2 describe-instances --filters Name=instance-state-name,Values=running', hint: 'aws ec2 describe-instances --filters Name=instance-state-name,Values=running', out: '"Instances": [\n  {"InstanceId": "i-0web1", "InstanceType": "t3.medium", "Placement": {"AvailabilityZone": "us-east-1a"}},\n  {"InstanceId": "i-0web2", "InstanceType": "t3.medium", "Placement": {"AvailabilityZone": "us-east-1b"}}\n]', ask: { q: 'Are the two web servers in the same AZ or different AZs?', accept: ['different', 'different azs', 'different az'], why: 'Different AZs = high availability for the web tier.' }, why: 'Compute inventory.' },
     { t: 'List the Lambda functions.', accept: [/^aws lambda list-functions$/], show: 'aws lambda list-functions', hint: 'aws lambda list-functions', out: '{\n  "Functions": [{"FunctionName": "resize-images", "Runtime": "python3.12"}, {"FunctionName": "nightly-report", "Runtime": "nodejs22.x"}]\n}', why: 'Serverless functions.' },
     { t: 'List the RDS database instances.', accept: [/^aws rds describe-db-instances$/], show: 'aws rds describe-db-instances', hint: 'aws rds describe-db-instances', out: '{\n  "DBInstances": [{"DBInstanceIdentifier": "orders-db", "Engine": "postgres", "MultiAZ": true}]\n}', ask: { q: 'Is orders-db deployed Multi-AZ (true/false)?', accept: ['true', 'yes'], why: 'Multi-AZ keeps a standby in another AZ for automatic failover.' }, why: 'Managed relational database.' },
     { t: 'List the SQS queues.', accept: [/^aws sqs list-queues$/], show: 'aws sqs list-queues', hint: 'aws sqs list-queues', out: '{\n  "QueueUrls": ["https://sqs.us-east-1.amazonaws.com/111122223333/orders-queue"]\n}', why: 'Decoupling between the web tier and order processing.' }],
    'EC2 across AZs, Lambda for events, RDS Multi-AZ for the database, SQS between tiers — the shape of a typical AWS application.', ['describe-instances --filters', 'lambda list-functions', 'rds describe-db-instances', 'sqs list-queues']);

  // ---------- Domain 4 labs ----------
  M('clf-buy', 'Pick the purchasing option', '4.1 lab',
    'Pick the EC2 purchasing option for each workload.', ['On-Demand Instances', 'Reserved Instances', 'Savings Plans', 'Spot Instances', 'Dedicated Hosts', 'Dedicated Instances', 'On-Demand Capacity Reservations'],
    [['A two-week marketing site with unpredictable traffic', 'On-Demand Instances', 'No commitment.'],
     ['A database server that will run 24/7 on the same instance type for 3 years', 'Reserved Instances', 'Up to ~72% off for a 1- or 3-year term.'],
     ['Steady compute spend across EC2, Fargate and Lambda that keeps changing instance types', 'Savings Plans', 'Flexible commitment in $/hour.'],
     ['Fault-tolerant image rendering that can be interrupted', 'Spot Instances', 'Up to ~90% off; AWS can reclaim with a 2-minute warning.'],
     ['BYOL software licensed per physical socket', 'Dedicated Hosts', 'A whole physical server you control.'],
     ['Compliance requires instances on hardware not shared with other customers, without host-level control', 'Dedicated Instances', 'Single-tenant hardware.'],
     ['Guarantee capacity in one AZ for a launch next Tuesday, no term commitment', 'On-Demand Capacity Reservations', 'Reserve capacity, pay On-Demand rates.']],
    'On-Demand = flexible; RIs/Savings Plans = commit for discount; Spot = interruptible and cheapest; Dedicated = isolation/licensing; Capacity Reservations = guaranteed capacity.');
  T('clf-billing', 'Budgets, costs and tags', '4.2 lab · AWS CLI',
    'Ticket: set a $500 monthly budget alert and find out which project is spending. (Simulated AWS CloudShell.)',
    CLI,
    [{ t: 'Create the budget defined in budget.json for account 111122223333, with the notifications in notify.json.', accept: [/^aws budgets create-budget --account-id 111122223333 --budget file:\/\/budget\.json --notifications-with-subscribers file:\/\/notify\.json$/], show: 'aws budgets create-budget --account-id 111122223333 --budget file://budget.json --notifications-with-subscribers file://notify.json', hint: 'aws budgets create-budget --account-id … --budget file://… --notifications-with-subscribers file://…', out: '', why: 'AWS Budgets alerts before you overspend (actual or forecast).' },
     { t: 'Get this month\'s cost grouped by the cost allocation tag Project (start 2026-12-01, end 2026-12-08, monthly, UnblendedCost).', accept: [/^aws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-08 --granularity MONTHLY --metrics UnblendedCost --group-by Type=TAG,Key=Project$/], show: 'aws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-08 --granularity MONTHLY --metrics UnblendedCost --group-by Type=TAG,Key=Project', hint: '… --group-by Type=TAG,Key=Project', out: '"Groups": [\n  {"Keys": ["Project$website"], "Metrics": {"UnblendedCost": {"Amount": "121.40"}}},\n  {"Keys": ["Project$data-lake"], "Metrics": {"UnblendedCost": {"Amount": "388.95"}}},\n  {"Keys": ["Project$"], "Metrics": {"UnblendedCost": {"Amount": "36.12"}}}\n]', ask: { q: 'Which project spends the most?', accept: ['data-lake', 'data lake'], why: '"Project$" with no value is untagged spend — tag those resources.' }, why: 'Cost Explorer + cost allocation tags show who spends what.' },
     { t: 'List the AWS Organizations member accounts (consolidated billing).', accept: [/^aws organizations list-accounts$/], show: 'aws organizations list-accounts', hint: 'aws organizations list-accounts', out: '{\n  "Accounts": [{"Name": "management", "Id": "111122223333"}, {"Name": "prod", "Id": "444455556666"}, {"Name": "dev", "Id": "777788889999"}]\n}', ask: { q: 'How many accounts share one bill?', accept: ['3', 'three'], why: 'Consolidated billing: one bill, combined volume discounts, shared RI/Savings Plans benefits.' }, why: 'AWS Organizations.' }],
    'Budgets alert, Cost Explorer analyses, Pricing Calculator estimates, cost allocation tags attribute, Organizations consolidates billing.', ['budgets create-budget', 'ce get-cost-and-usage --group-by Type=TAG', 'organizations list-accounts']);
  M('clf-cost-tools', 'Pick the billing tool', '4.2 lab',
    'Pick the billing or cost-management tool for each need.', ['AWS Budgets', 'AWS Cost Explorer', 'AWS Pricing Calculator', 'AWS Cost and Usage Report', 'AWS Organizations consolidated billing', 'Cost allocation tags'],
    [['Email me when this month\'s forecast passes $500', 'AWS Budgets', 'Alerts on actual or forecast.'],
     ['See the last 12 months of spending by service and forecast the next three', 'AWS Cost Explorer', 'Visualise and forecast.'],
     ['Estimate the monthly cost of a new architecture before building it', 'AWS Pricing Calculator', 'Estimates.'],
     ['The most detailed line-item billing data, delivered to S3 for analysis', 'AWS Cost and Usage Report', 'CUR.'],
     ['One bill for 30 accounts, with combined volume discounts', 'AWS Organizations consolidated billing', 'Single payer.'],
     ['Split costs by department or project', 'Cost allocation tags', 'Must be activated in Billing to appear in reports.']],
    'Budgets = alerts, Cost Explorer = analysis, Pricing Calculator = estimates, CUR = raw detail, Organizations = one bill, tags = attribution.');
  M('clf-support', 'Pick the support option or resource', '4.3 lab',
    'Pick the AWS support plan, resource or team for each need.', ['Basic Support', 'AWS Business Support+', 'AWS Enterprise Support', 'AWS Unified Operations', 'AWS re:Post', 'AWS Prescriptive Guidance', 'AWS Trust and Safety team', 'AWS Health Dashboard', 'AWS Professional Services', 'AWS Partner Network'],
    [['Included with every account: customer service, documentation, forums and core Trusted Advisor checks', 'Basic Support', 'Free.'],
     ['A business running production workloads wants 24/7 access to technical support engineers', 'AWS Business Support+', 'Production workloads.'],
     ['Business-critical workloads with a designated technical account manager (TAM)', 'AWS Enterprise Support', 'Proactive guidance and a TAM.'],
     ['Mission-critical operations wanting the highest-touch, most hands-on AWS support', 'AWS Unified Operations', 'Top support tier.'],
     ['Ask the community and AWS experts a technical question', 'AWS re:Post', 'Community Q&A.'],
     ['Proven patterns and step-by-step strategies for a migration', 'AWS Prescriptive Guidance', 'Guides and patterns.'],
     ['Report that an AWS IP address is sending spam or attacking your site', 'AWS Trust and Safety team', 'Abuse reports.'],
     ['See AWS events and scheduled maintenance that affect your resources', 'AWS Health Dashboard', 'Personalised service health (also via the AWS Health API).'],
     ['Hire AWS\'s own experts to deliver a project', 'AWS Professional Services', 'Consulting from AWS.'],
     ['Find a consulting partner (system integrator) or software vendor (ISV)', 'AWS Partner Network', 'Partners, also in AWS Marketplace.']],
    'Plans scale from Basic (free) to Business Support+, Enterprise Support and Unified Operations. Self-help: docs, whitepapers, blogs, Knowledge Center, re:Post, Prescriptive Guidance.');
  O('clf-d4-wrap', 'Get a cost surprise under control', 'Domain 4 combined',
    'The monthly bill doubled. Put a sensible response in order.',
    [['Open Cost Explorer and find which service and account grew', 'Find where the money went.'],
     ['Group by cost allocation tag to find the owning project', 'Who owns it?'],
     ['Check Trusted Advisor cost-optimization checks for idle or underused resources', 'Quick wins.'],
     ['Stop or rightsize the waste and fix the cause', 'Act on the findings.'],
     ['Consider Savings Plans or Reserved Instances for the steady baseline', 'Commit only after the baseline is right.'],
     ['Create AWS Budgets alerts on actual and forecast spend', 'Catch the next surprise early.']],
    'Find → attribute → fix → commit → alert. Committing to discounts before cleaning up locks in waste.');

  // ================= Domain 3 · Cloud Technology and Services =================
  RK.add({ track: TR, id: '3.1', dom: 3, short: 'Deploying and operating', title: 'Define methods of deploying and operating in the AWS Cloud',
    goal: 'Choose between the AWS Management Console, programmatic access (APIs, SDKs, CLI) and infrastructure as code, decide on one-time versus repeatable processes, and identify deployment models.',
    kw: /\b(console|cli|sdk|api|cloudshell|infrastructure as code|iac|cloudformation|cdk|deployment model|hybrid|on-premises|one-time|repeatable)/,
    parts: [
      P('Ways to access and provision AWS', 'Decide between the console, programmatic access and infrastructure as code.',
        SEC('a01', [5]) + '<h3>Picking the method</h3><p>The <b>AWS Management Console</b> is best for learning, exploring and one-off tasks. <b>Programmatic access</b> — the <b>AWS CLI</b> (also available in the browser as <b>AWS CloudShell</b>), the <b>SDKs</b> for languages like Python and JavaScript, and the underlying <b>APIs</b> — is for scripts and applications. <b>Infrastructure as code (IaC)</b> with <b>AWS CloudFormation</b> (templates in YAML/JSON) or the <b>AWS CDK</b> (real programming languages) describes whole environments in files that are reviewed, versioned and deployed identically every time.</p><p>Rule of thumb: for a one-time operation the console is fine; if you will do it again, in another Region or for another team, make it a <b>repeatable process</b> with IaC or scripts.</p>' +
        pro("Clicking through the console in production is called \"ClickOps\". Teams that move to IaC can rebuild an environment from scratch after a disaster — and review every change in a pull request.") + trap("Every way of accessing AWS — console, CLI, SDK — calls the same APIs and is controlled by the same IAM permissions."),
        [['Best way to create the same environment in three Regions every sprint?', 'Infrastructure as code (CloudFormation or CDK)', ['Click through the console each time', 'Email AWS Support', 'Copy screenshots'], 'Repeatable.'],
         ['Which tool lets you run AWS CLI commands in the browser without installing anything?', 'AWS CloudShell', ['AWS Artifact', 'Amazon WorkSpaces', 'AWS Amplify'], 'Browser-based shell.']],
        'clf-access'),
      P('Deployment models and operating choices', 'Identify cloud, hybrid and on-premises deployment models and operate workloads appropriately.',
        SEC('a01', [2, 3]) + '<p>On AWS the three <b>deployment models</b> look like this: <b>cloud</b> (all-in on AWS), <b>hybrid</b> (on-premises connected to AWS, for example with Site-to-Site VPN, Direct Connect, Storage Gateway or AWS Outposts running AWS infrastructure in your data center) and <b>on-premises</b> (private cloud on your own hardware). Many organisations stay hybrid for years while they migrate.</p>' +
        pro("Hybrid is the normal state for government and defense customers: some systems must stay on premises, so connecting them securely to AWS is a core cloud-engineer skill.") + trap("\"Private cloud\" and \"on-premises\" are used interchangeably on the exam. A company running its own virtualised data center is not using the AWS Cloud."),
        [['A company keeps some systems on premises and connects them to AWS. Deployment model?', 'Hybrid', ['Cloud', 'On-premises only', 'Multi-Region'], 'Both, connected.'],
         ['Which service runs AWS infrastructure inside your own data center?', 'AWS Outposts', ['AWS Snowball', 'Amazon CloudFront', 'AWS Organizations'], 'Hybrid.']],
        'clf-d3-wrap')
    ],
    wrap: { recap: ['Console for one-off; CLI/CloudShell, SDKs and APIs for programs; IaC (CloudFormation, CDK) for repeatable environments.', 'All access methods call the same APIs under the same IAM permissions.', 'Deployment models: cloud, hybrid, on-premises (private cloud).', 'Repeat it? Automate it.'], lab: null } });

  RK.add({ track: TR, id: '3.2', dom: 3, short: 'Global infrastructure', title: 'Define the AWS global infrastructure',
    goal: 'Describe Regions, Availability Zones and edge locations, achieve high availability with multiple AZs, and decide when to use multiple Regions.',
    kw: /\b(region|availability zone|\baz\b|edge location|global infrastructure|data sovereignty|disaster recovery|multi-region|local zone|wavelength|global accelerator)/,
    parts: [
      P('Regions, Availability Zones and edge locations', 'Describe how Regions, Availability Zones and edge locations relate to each other.',
        SEC('a01', [4]) + pro("Choose a Region by four factors: compliance and data residency, latency to users, service availability, and price. They differ between Regions.") + trap("Availability Zones are physically separate with independent power, cooling and networking, so they do not share single points of failure — that is why spreading across them gives high availability."),
        [['What is an Availability Zone?', 'One or more discrete data centers with redundant power and networking in a Region', ['A single server rack', 'A CloudFront cache', 'A country'], 'Isolated locations.'],
         ['Edge locations are mainly used by…', 'Amazon CloudFront and Route 53 to serve users with low latency', ['Amazon RDS backups', 'IAM', 'AWS Organizations'], 'Close to users.']],
        'clf-geo'),
      P('High availability and when to use multiple Regions', 'Design for high availability across AZs and decide when multiple Regions are needed.',
        '<h3>Multi-AZ for availability</h3><p>Deploying across at least two Availability Zones — for example, EC2 instances in two AZs behind a load balancer and an RDS database in Multi-AZ mode — keeps an application running when one AZ has a problem. This is the standard design for production.</p><h3>Multi-Region for specific needs</h3><p>Use <b>multiple Regions</b> when you need <b>disaster recovery</b> or <b>business continuity</b> against a whole-Region outage, <b>low latency</b> for users on several continents, or <b>data sovereignty</b> — keeping data inside a specific country to satisfy law. Multi-Region costs more and is more complex, so it should be driven by a real requirement.</p>' +
        pro("Write down the recovery time and recovery point the business actually needs before designing multi-Region. Many workloads are well served by Multi-AZ plus backups copied to a second Region.") + trap("Data does not leave a Region unless you move it (replication, copying). That is what makes Region choice useful for data sovereignty."),
        [['Minimum design for a highly available production app in one Region?', 'Spread across at least two Availability Zones', ['One large instance', 'Two instances in the same AZ', 'One instance per edge location'], 'Survive an AZ failure.'],
         ['Customer data must stay in Germany by law. What drives the design?', 'Data sovereignty — use a Region in Germany', ['Edge locations', 'Spot Instances', 'Lower latency only'], 'Region choice.']],
        'clf-d1-wrap')
    ],
    wrap: { recap: ['Region = geographic area with multiple isolated AZs; edge locations cache content close to users.', 'AZs do not share single points of failure — use two or more for high availability.', 'Multiple Regions for disaster recovery, business continuity, low latency worldwide, data sovereignty.', 'Pick a Region by compliance, latency, service availability, price.'], lab: null } });

  RK.add({ track: TR, id: '3.3', dom: 3, short: 'Compute services', title: 'Identify AWS compute services',
    goal: 'Recognise EC2 instance types, container options, serverless compute, Auto Scaling and load balancers, and when to use each.',
    kw: /\b(ec2|instance type|compute optimized|memory optimized|storage optimized|general purpose|container|ecs|eks|fargate|lambda|serverless|auto scaling|load balanc|elb|elastic beanstalk|lightsail|batch)/,
    parts: [
      P('EC2 instance types and containers', 'Match EC2 instance families and container services to workloads.',
        SEC('a02', [0]) + '<h3>Instance families</h3><p><b>General purpose</b> (M, T) balance CPU and memory for web servers and small databases. <b>Compute optimized</b> (C) suit CPU-heavy work like encoding and gaming servers. <b>Memory optimized</b> (R, X) suit large in-memory databases and caches. <b>Storage optimized</b> (I, D) suit high local disk I/O such as data warehouses. <b>Accelerated computing</b> (P, G, Inf, Trn) add GPUs or AI chips.</p><h3>Containers</h3><p><b>Amazon ECS</b> is AWS\'s own container orchestrator; <b>Amazon EKS</b> is managed Kubernetes. Both can run on EC2 instances you manage or on <b>AWS Fargate</b>, which runs containers without servers to manage.</p>' +
        pro("If a team already knows Kubernetes or needs portability across clouds, EKS fits; if they want the simplest AWS-native option, ECS on Fargate is usually less work.") + trap("Fargate is not an orchestrator — it is serverless capacity that ECS and EKS run containers on."),
        [['A data warehouse needs very high local disk throughput. Instance family?', 'Storage optimized', ['Compute optimized', 'Memory optimized', 'General purpose'], 'I/D families.'],
         ['Run containers without managing EC2 instances:', 'AWS Fargate', ['Amazon EBS', 'AWS Outposts', 'Amazon Lightsail only'], 'Serverless containers.']],
        'clf-compute'),
      P('Serverless, Auto Scaling and load balancers', 'Recognise serverless compute, explain Auto Scaling as elasticity, and identify load balancer purposes.',
        '<h3>Serverless</h3><p><b>AWS Lambda</b> runs code in response to events — an upload, an API call, a schedule — for up to 15 minutes per invocation, billed per request and per millisecond. There are no servers to patch or scale.</p><h3>Elastic fleets</h3><p><b>Amazon EC2 Auto Scaling</b> adds instances when demand rises and removes them when it falls — that is elasticity, and it also replaces unhealthy instances. <b>Elastic Load Balancing</b> spreads traffic across healthy targets in multiple AZs: the <b>Application Load Balancer</b> for HTTP/HTTPS (layer 7, path- and host-based routing) and the <b>Network Load Balancer</b> for very high-performance TCP/UDP (layer 4).</p><p>Simpler options exist too: <b>Elastic Beanstalk</b> deploys web apps without managing the pieces, and <b>Amazon Lightsail</b> offers simple, fixed-price virtual servers.</p>' +
        pro("Load balancer + Auto Scaling group across two AZs is the most common production pattern on AWS. Learn it well; you will build it repeatedly.") + trap("Lambda is not for long-running jobs: the maximum run time is 15 minutes. A 2-hour batch job belongs on EC2, ECS/Fargate or AWS Batch."),
        [['Which service provides elasticity for a fleet of EC2 instances?', 'Amazon EC2 Auto Scaling', ['Amazon EBS', 'AWS Config', 'Amazon Route 53 only'], 'Add and remove instances.'],
         ['What is the main purpose of a load balancer?', 'Distribute traffic across healthy targets', ['Store backups', 'Encrypt S3 objects', 'Grant IAM permissions'], 'Availability and scale.']],
        'clf-d3-wrap')
    ],
    wrap: { recap: ['Families: general purpose, compute optimized, memory optimized, storage optimized, accelerated.', 'Containers: ECS (AWS-native) or EKS (Kubernetes), on EC2 or Fargate (serverless).', 'Lambda: event-driven, pay per request, 15-minute limit.', 'Auto Scaling = elasticity; Elastic Load Balancing (ALB layer 7, NLB layer 4) distributes traffic.'], lab: null } });

  RK.add({ track: TR, id: '3.4', dom: 3, short: 'Database services', title: 'Identify AWS database services',
    goal: 'Decide between EC2-hosted and managed databases, identify relational, NoSQL and in-memory databases, and identify database migration tools.',
    kw: /\b(database|rds|aurora|dynamodb|nosql|relational|elasticache|memorydb|redshift|neptune|documentdb|dms|sct|schema conversion|database migration)/,
    parts: [
      P('Managed vs self-managed and the database families', 'Choose between EC2-hosted and managed databases and identify relational, NoSQL and in-memory options.',
        SEC('a02', [2]) + '<h3>EC2 or managed?</h3><p>A database on <b>EC2</b> gives full control of the OS and engine — useful for unusual versions or configurations — but you handle patching, backups, replication and failover. <b>AWS managed databases</b> do that undifferentiated work for you, which is why they are the default choice.</p><p><b>Relational</b>: <b>Amazon RDS</b> (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server) and <b>Amazon Aurora</b> (MySQL- and PostgreSQL-compatible, built for the cloud). <b>NoSQL</b>: <b>Amazon DynamoDB</b>, a serverless key-value and document database with single-digit-millisecond performance at any scale. <b>In-memory</b>: <b>Amazon ElastiCache</b> (Redis-compatible and Memcached) for caching and sessions.</p>' +
        pro("Put a cache in front of a busy relational database before buying a bigger database. ElastiCache often removes most of the read load for a fraction of the cost.") + trap("Amazon Redshift is a data warehouse for analytics, not a transactional database for an online store."),
        [['Serverless NoSQL key-value database with single-digit-millisecond latency:', 'Amazon DynamoDB', ['Amazon RDS', 'Amazon Redshift', 'Amazon Aurora'], 'NoSQL.'],
         ['Main reason to choose RDS over a database on EC2?', 'AWS handles patching, backups and failover', ['It allows OS root access', 'It is always free', 'It supports only NoSQL'], 'Managed service.']],
        'clf-db'),
      P('Database migration', 'Identify AWS DMS and AWS SCT and when each is used.',
        '<h3>Moving databases</h3><p><b>AWS Database Migration Service (AWS DMS)</b> migrates databases to AWS while the source stays fully operational, using continuous replication to minimise downtime. It handles <b>homogeneous</b> migrations (Oracle → Oracle, MySQL → Aurora MySQL) directly. For <b>heterogeneous</b> migrations between different engines (Oracle → Aurora PostgreSQL), the <b>AWS Schema Conversion Tool (AWS SCT)</b> — and DMS Schema Conversion — first converts the schema and code, then DMS moves the data.</p>' +
        pro("Run DMS in full-load-plus-ongoing-replication mode and cut over during a short maintenance window. Users barely notice the move.") + trap("SCT converts schemas and code; DMS moves data. A different-engine migration usually needs both."),
        [['Oracle to Aurora PostgreSQL: which tool converts the schema?', 'AWS Schema Conversion Tool (SCT)', ['AWS Snowball', 'Amazon Athena', 'AWS Backup'], 'Heterogeneous migration.'],
         ['Which service keeps the source database running while data migrates?', 'AWS Database Migration Service (DMS)', ['AWS SCT', 'Amazon S3 Glacier', 'AWS Artifact'], 'Continuous replication.']],
        'clf-7rs')
    ],
    wrap: { recap: ['EC2-hosted = full control, full work; managed (RDS, Aurora, DynamoDB) = AWS handles patching, backups, failover.', 'Relational: RDS, Aurora. NoSQL: DynamoDB. In-memory: ElastiCache.', 'DMS moves data with minimal downtime (continuous replication).', 'SCT converts schemas and code between different engines.'], lab: null } });

  RK.add({ track: TR, id: '3.5', dom: 3, short: 'Network services', title: 'Identify AWS network services',
    goal: 'Identify the components of a VPC, understand VPC security, explain Amazon Route 53, and identify network connectivity options to AWS.',
    kw: /\b(vpc|subnet|gateway|route table|security group|network acl|nacl|route 53|dns|vpn|direct connect|cloudfront|transit gateway|peering)/,
    parts: [
      P('VPC components and security', 'Identify VPC components and compare security groups, network ACLs and Amazon Inspector.',
        SEC('a02', [3]) + '<h3>Inside a VPC</h3><p>A <b>VPC</b> is your private network in a Region. <b>Subnets</b> divide it, each in one AZ; a <b>public subnet</b> has a route to an <b>internet gateway</b>, a <b>private subnet</b> does not (it can reach out through a <b>NAT gateway</b>). <b>Route tables</b> decide where traffic goes.</p><h3>VPC security</h3><p><b>Security groups</b> are stateful firewalls on instances with allow rules only. <b>Network ACLs</b> are stateless filters on subnets with numbered allow and deny rules. <b>Amazon Inspector</b> adds network reachability findings and vulnerability scanning for the instances inside.</p>' +
        pro("Keep databases in private subnets with security groups that only accept traffic from the app tier's security group — no IP lists to maintain.") + trap("Security groups are stateful (return traffic is allowed automatically) and allow-only; network ACLs are stateless and can deny."),
        [['Which filter is stateless and applies to a whole subnet?', 'Network ACL', ['Security group', 'IAM policy', 'Route 53'], 'Subnet-level, allow and deny.'],
         ['What makes a subnet "public"?', 'A route to an internet gateway', ['Being in us-east-1', 'Having a NAT gateway inside it', 'Using IPv6 only'], 'Route table.']],
        'clf-vpc'),
      P('Route 53 and connectivity to AWS', 'Explain Route 53 and choose between Site-to-Site VPN and Direct Connect.',
        '<h3>Amazon Route 53</h3><p><b>Route 53</b> is AWS\'s highly available <b>DNS</b> service: it registers domains, translates names to IP addresses, checks endpoint health, and routes users with policies such as latency-based, geolocation, weighted and failover routing.</p><h3>Connecting your network to AWS</h3><p><b>AWS Site-to-Site VPN</b> creates encrypted tunnels over the public internet — quick to set up and inexpensive. <b>AWS Direct Connect</b> is a private, dedicated connection from your data center to AWS with consistent bandwidth and latency, taking weeks to provision. <b>AWS Client VPN</b> connects individual users. Many companies use Direct Connect with a VPN as backup.</p>' +
        pro("For a quick pilot, start with Site-to-Site VPN. Move to Direct Connect when steady large transfers or predictable latency justify the cost and lead time.") + trap("Direct Connect does not go over the public internet and is not encrypted by default; add a VPN or MACsec when encryption is required."),
        [['Which service is AWS\'s DNS?', 'Amazon Route 53', ['Amazon CloudFront', 'AWS Direct Connect', 'Amazon VPC'], 'Domains, DNS, routing, health checks.'],
         ['Private, dedicated link with consistent latency from a data center to AWS:', 'AWS Direct Connect', ['AWS Site-to-Site VPN', 'Internet gateway', 'NAT gateway'], 'Not over the internet.']],
        'clf-net')
    ],
    wrap: { recap: ['VPC → subnets (one AZ each), route tables, internet gateway (public), NAT gateway (private outbound).', 'Security groups: stateful, instance, allow-only. NACLs: stateless, subnet, allow + deny. Inspector checks what runs inside.', 'Route 53: DNS, domain registration, health checks, routing policies.', 'Connectivity: Site-to-Site VPN (internet, quick), Direct Connect (private, consistent), Client VPN (users).'], lab: 'c-aws-s3' } });

  RK.add({ track: TR, id: '3.6', dom: 3, short: 'Storage services', title: 'Identify AWS storage services',
    goal: 'Identify uses for object storage and S3 storage classes, block storage, file services and cached file systems, and use cases for lifecycle policies and AWS Backup.',
    kw: /\b(s3|object storage|storage class|glacier|intelligent-tiering|standard-ia|ebs|block storage|instance store|efs|fsx|file system|storage gateway|lifecycle|aws backup|snow)/,
    parts: [
      P('Object storage and S3 storage classes', 'Identify uses for object storage and the differences between S3 storage classes and lifecycle policies.',
        SEC('a02', [1]) + '<h3>S3 storage classes</h3><p><b>S3 Standard</b> for frequently accessed data; <b>S3 Intelligent-Tiering</b> moves objects between tiers automatically when access patterns are unknown; <b>S3 Standard-IA</b> and <b>S3 One Zone-IA</b> for infrequent access (One Zone stores data in a single AZ — cheaper, less resilient); <b>S3 Glacier Instant Retrieval</b>, <b>Glacier Flexible Retrieval</b> and <b>Glacier Deep Archive</b> for archives, from milliseconds to hours to retrieve. <b>Lifecycle policies</b> transition objects between classes and expire them on a schedule.</p>' +
        pro("Most log and backup buckets should have a lifecycle policy from day one. Without one, years of rarely read data sit in S3 Standard at full price.") + trap("S3 is object storage, not a disk you can install an OS on — that is EBS. S3 durability is designed for eleven nines (99.999999999%)."),
        [['Lowest-cost S3 class for data retrieved maybe once a year, where hours of retrieval time is fine:', 'S3 Glacier Deep Archive', ['S3 Standard', 'S3 Standard-IA', 'S3 Intelligent-Tiering'], 'Cheapest archive.'],
         ['What automatically moves objects to cheaper classes after 30 days?', 'An S3 lifecycle policy', ['A security group', 'AWS Budgets', 'Route 53'], 'Transitions and expiration.']],
        'clf-s3'),
      P('Block, file, hybrid storage and AWS Backup', 'Identify block storage, file services, cached file systems and AWS Backup use cases.',
        '<h3>Block storage</h3><p><b>Amazon EBS</b> volumes are persistent network disks for EC2 in one AZ, with snapshots stored in S3. <b>Instance store</b> is very fast storage physically attached to the host and <b>lost when the instance stops</b> — for temporary data only.</p><h3>File and hybrid</h3><p><b>Amazon EFS</b> is a managed, elastic NFS file system shared by many Linux instances. <b>Amazon FSx</b> provides managed Windows File Server, Lustre (high-performance computing), NetApp ONTAP and OpenZFS. <b>AWS Storage Gateway</b> gives on-premises applications a local cache backed by AWS storage — a <b>cached file system</b> for hybrid setups.</p><h3>Protection</h3><p><b>AWS Backup</b> centralises backup policies and schedules across EBS, RDS, EFS, DynamoDB, FSx and more, across accounts and Regions.</p>' +
        pro("Use AWS Backup with a backup policy applied through AWS Organizations so new accounts are protected automatically, not when someone remembers.") + trap("EBS volumes live in one Availability Zone. To use the data in another AZ, create a snapshot and restore it there."),
        [['Shared Windows file shares with Active Directory integration:', 'Amazon FSx for Windows File Server', ['Amazon EFS', 'Amazon EBS', 'Instance store'], 'Windows file service.'],
         ['Storage that is lost when an EC2 instance stops:', 'Instance store', ['Amazon EBS', 'Amazon S3', 'Amazon EFS'], 'Ephemeral.']],
        'clf-storage')
    ],
    wrap: { recap: ['Object: S3 (Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier Instant/Flexible/Deep Archive).', 'Lifecycle policies transition and expire objects automatically.', 'Block: EBS (persistent, one AZ) and instance store (ephemeral). File: EFS (Linux NFS), FSx (Windows, Lustre, ONTAP, OpenZFS).', 'Hybrid: Storage Gateway (cached file system). Central protection: AWS Backup.'], lab: null } });

  RK.add({ track: TR, id: '3.7', dom: 3, short: 'AI/ML and analytics services', title: 'Identify AWS AI/ML services and analytics services',
    goal: 'Understand AWS AI/ML services and the tasks they accomplish, and identify the services for data analytics.',
    kw: /\b(sagemaker|lex|rekognition|comprehend|transcribe|polly|translate|textract|bedrock|kendra|machine learning|\bml\b|artificial intelligence|athena|kinesis|glue|quick|quicksight|redshift|emr|opensearch|analytics)/,
    parts: [
      P('AI and machine-learning services', 'Match AWS AI/ML services to the tasks they accomplish.',
        SEC('a02', [4]) + '<h3>Build your own or use ready-made</h3><p><b>Amazon SageMaker AI</b> is the platform for building, training and deploying your own machine-learning models. Ready-made AI services need no ML expertise: <b>Amazon Lex</b> (chatbots and voice bots), <b>Amazon Rekognition</b> (image and video analysis), <b>Amazon Comprehend</b> (sentiment, entities, key phrases), <b>Amazon Transcribe</b> (speech to text), <b>Amazon Polly</b> (text to speech), <b>Amazon Translate</b>, <b>Amazon Textract</b> (text and tables from documents) and <b>Amazon Kendra</b> (intelligent search). <b>Amazon Bedrock</b> gives API access to foundation models for generative AI applications.</p>' +
        pro("Ready-made AI services turn months of ML work into an API call. Check them before proposing a custom SageMaker model.") + trap("Lex builds conversational interfaces; Polly speaks text aloud; Transcribe converts speech to text. Matching the direction of the conversion is a frequent question."),
        [['Which service builds chatbots?', 'Amazon Lex', ['Amazon Polly', 'Amazon Athena', 'Amazon Kinesis'], 'Conversational AI.'],
         ['Which service do you use to build, train and deploy your own ML models?', 'Amazon SageMaker AI', ['Amazon Rekognition', 'Amazon Comprehend', 'AWS Glue'], 'ML platform.']],
        'clf-ai'),
      P('Analytics services', 'Identify the AWS services for ingesting, preparing, querying and visualising data.',
        '<h3>The analytics pipeline</h3><p><b>Amazon Kinesis</b> ingests and processes <b>streaming</b> data in real time (clickstreams, IoT telemetry, logs). <b>AWS Glue</b> is serverless data integration: it discovers and catalogs data and runs extract-transform-load (ETL) jobs. <b>Amazon Athena</b> runs standard SQL directly on data in S3 with no servers, paying per query. <b>Amazon Redshift</b> is the data warehouse for large-scale analytics. <b>Amazon EMR</b> runs big-data frameworks such as Spark. <b>Amazon OpenSearch Service</b> searches and analyses logs. <b>Amazon Quick</b> provides business intelligence dashboards (the capability formerly sold as Amazon QuickSight).</p>' +
        pro("A data lake on S3 + Glue catalog + Athena is one of the cheapest ways to start analytics: no servers, pay per query.") + trap("Athena queries data where it already sits in S3. If the question says \"without loading data into a database\", Athena is the likely answer."),
        [['Run SQL on log files in S3 without servers:', 'Amazon Athena', ['Amazon Kinesis', 'Amazon RDS', 'Amazon Lex'], 'Serverless query on S3.'],
         ['Ingest real-time clickstream data:', 'Amazon Kinesis', ['AWS Glue', 'Amazon Athena', 'Amazon Polly'], 'Streaming.']],
        'clf-d3-wrap')
    ],
    wrap: { recap: ['SageMaker AI builds custom models; Bedrock offers foundation models via API.', 'Ready-made AI: Lex (bots), Rekognition (vision), Comprehend (text), Transcribe (speech→text), Polly (text→speech), Translate, Textract, Kendra.', 'Analytics: Kinesis (stream), Glue (catalog/ETL), Athena (SQL on S3), Redshift (warehouse), EMR (big data).', 'Amazon Quick for BI dashboards; OpenSearch for log search.'], lab: null } });

  RK.add({ track: TR, id: '3.8', dom: 3, short: 'Other in-scope services', title: 'Identify services from other in-scope AWS service categories',
    goal: 'Choose services for messaging and notifications, business applications, business support, developer tools, end-user computing, frontend and mobile, and IoT.',
    kw: /\b(sns|sqs|eventbridge|ses|connect|codebuild|codepipeline|codecommit|codedeploy|x-ray|workspaces|appstream|amplify|iot|notification|queue|message)/,
    parts: [
      P('Messaging, business applications and support', 'Choose services to deliver messages and notifications, meet business application needs and get business support.',
        '<h3>Application integration</h3><p><b>Amazon SNS</b> (Simple Notification Service) <i>pushes</i> messages to many subscribers at once — email, SMS, Lambda, SQS — for alerts and fan-out. <b>Amazon SQS</b> (Simple Queue Service) <i>queues</i> messages so producers and consumers are decoupled; a slow worker never loses an order. <b>Amazon EventBridge</b> is an event bus that routes events from AWS services, your apps and SaaS products to targets by rules and schedules.</p><h3>Business applications and support</h3><p><b>Amazon Connect</b> is a cloud contact center; <b>Amazon SES</b> (Simple Email Service) sends transactional and marketing email at scale. For business support assistance, customers use AWS Support plans and customer enablement services such as AWS Professional Services and AWS IQ-style expert marketplaces.</p>' +
        pro("Putting SQS between a web tier and a back-end processor is the simplest way to survive traffic spikes: the queue absorbs the burst and workers catch up.") + trap("SNS pushes to subscribers immediately; SQS holds messages until a consumer polls for them. \"Decouple\" and \"buffer\" point to SQS; \"notify many\" points to SNS."),
        [['Email and text on-call engineers when an alarm fires:', 'Amazon SNS', ['Amazon SQS', 'Amazon SES only', 'AWS X-Ray'], 'Push notifications.'],
         ['Decouple a web tier from a slow order processor:', 'Amazon SQS', ['Amazon SNS', 'Amazon Connect', 'AWS Amplify'], 'Queue.']],
        'clf-other'),
      P('Developer tools, end-user computing, frontend and IoT', 'Identify tools to build, deploy and troubleshoot applications, deliver desktops, build front ends and manage IoT devices.',
        '<h3>Developer tools</h3><p><b>AWS CodePipeline</b> orchestrates CI/CD release pipelines; <b>AWS CodeBuild</b> compiles code and runs tests; <b>AWS CodeDeploy</b> automates deployments; <b>AWS X-Ray</b> traces requests through distributed applications to find bottlenecks and errors.</p><h3>End-user computing</h3><p><b>Amazon WorkSpaces</b> provides persistent virtual desktops; <b>Amazon AppStream 2.0</b> streams individual desktop applications to a browser; <b>Amazon WorkSpaces Secure Browser</b> gives a secure, managed browser for internal web apps. These present the output of virtual machines on end-user devices.</p><h3>Frontend, mobile and IoT</h3><p><b>AWS Amplify</b> builds and hosts web and mobile front ends with authentication and APIs. <b>AWS IoT Core</b> securely connects and manages billions of IoT devices and routes their messages.</p>' +
        pro("WorkSpaces is popular with government contractors: data stays in AWS while staff work from any device, which simplifies laptop-loss incidents.") + trap("X-Ray traces requests across services; CloudWatch collects metrics and logs; CloudTrail audits API calls. Three different jobs."),
        [['Which service traces a request across microservices to find the slow one?', 'AWS X-Ray', ['AWS CloudTrail', 'AWS CodeBuild', 'Amazon Inspector'], 'Distributed tracing.'],
         ['Give remote employees persistent cloud desktops:', 'Amazon WorkSpaces', ['AWS Amplify', 'AWS IoT Core', 'Amazon Connect'], 'Desktop as a service.']],
        'clf-d3-wrap')
    ],
    wrap: { recap: ['SNS pushes notifications; SQS queues and decouples; EventBridge routes events by rules.', 'Amazon Connect = contact center; Amazon SES = email.', 'CodePipeline (CI/CD), CodeBuild (build/test), CodeDeploy, X-Ray (tracing).', 'WorkSpaces (desktops), AppStream 2.0 (apps), WorkSpaces Secure Browser; Amplify (front ends); IoT Core (devices).'], lab: null } });

  // ================= Domain 4 · Billing, Pricing, and Support =================
  RK.add({ track: TR, id: '4.1', dom: 4, short: 'Pricing models', title: 'Compare AWS pricing models',
    goal: 'Identify when to use each compute purchasing option, describe Reserved Instance flexibility and behaviour in AWS Organizations, and understand data transfer and storage pricing.',
    kw: /\b(on-demand|reserved instance|\bri\b|savings plan|spot|dedicated host|dedicated instance|capacity reservation|data transfer|pricing model|purchase option|free tier)/,
    parts: [
      P('Compute purchasing options', 'Identify when to use On-Demand, Reserved Instances, Savings Plans, Spot, Dedicated and Capacity Reservations.',
        SEC('a04', [0, 1]) + '<h3>Reserved Instance flexibility</h3><p><b>Standard RIs</b> give the biggest discount; <b>Convertible RIs</b> give less but can be exchanged for different instance families. Regional RIs apply <b>instance size flexibility</b> within a family (a discount for one m5.xlarge can cover two m5.large). In <b>AWS Organizations</b>, RI and Savings Plans discounts are shared across all accounts in the consolidated billing family by default, so unused reservations in one account benefit another (the management account can turn sharing off). <b>On-Demand Capacity Reservations</b> guarantee capacity in an AZ without a term commitment.</p>' +
        pro("Cover the steady 24/7 baseline with Savings Plans, run spiky load On-Demand, and push interruptible batch work to Spot. That mix is how mature teams keep compute bills sane.") + trap("Spot Instances can be interrupted with a two-minute warning. Never use them for a database that must stay up."),
        [['Fault-tolerant batch jobs that can be interrupted — cheapest option?', 'Spot Instances', ['On-Demand', 'Dedicated Hosts', 'Reserved Instances'], 'Up to ~90% off.'],
         ['In AWS Organizations, an unused RI in one account…', 'Can apply its discount to matching usage in other accounts', ['Is wasted', 'Is refunded automatically', 'Can only be used by the management account'], 'Shared across the billing family.']],
        'clf-buy'),
      P('Data transfer and storage pricing', 'Understand inbound and outbound data transfer costs and pricing for storage options and tiers.',
        '<h3>Data transfer</h3><p>Data <b>into</b> AWS from the internet is generally free. Data <b>out</b> to the internet is charged per GB. Transfer <b>between Regions</b> is charged. <b>Within a Region</b>, traffic between Availability Zones is charged, while traffic inside the same AZ over private IP addresses is generally free. Serving content through CloudFront often lowers outbound costs.</p><h3>Storage pricing</h3><p>S3 charges for storage per GB-month by class, requests, retrievals for infrequent and archive classes, and data transfer out. Cheaper classes have higher retrieval fees and sometimes minimum storage durations. EBS charges for provisioned size (and performance, for some volume types) whether or not the disk is full.</p>' +
        pro("Chatty services in different AZs or Regions can quietly generate large transfer bills. Check the data transfer line in Cost Explorer before blaming compute.") + trap("Free inbound transfer does not mean free networking. Outbound, cross-Region and cross-AZ traffic all cost money."),
        [['Which data transfer is generally free?', 'Inbound from the internet into AWS', ['Outbound to the internet', 'Between two Regions', 'Between AZs'], 'Data in is free.'],
         ['An EBS volume is billed on…', 'Provisioned size, used or not', ['Only the data written', 'Requests only', 'Nothing — it is free'], 'Pay for what you provision.']],
        'awx-cost')
    ],
    wrap: { recap: ['On-Demand (flexible), Reserved Instances (Standard/Convertible, 1–3 years), Savings Plans ($/hour commitment), Spot (interruptible, cheapest), Dedicated Hosts/Instances (isolation, BYOL), Capacity Reservations (guaranteed capacity).', 'Regional RIs have size flexibility; RI and Savings Plans discounts are shared across an Organization.', 'Data in: free. Out to internet, cross-Region and cross-AZ: charged.', 'Storage: price per GB-month by class plus requests and retrievals; EBS bills provisioned size.'], lab: null } });

  RK.add({ track: TR, id: '4.2', dom: 4, short: 'Billing, budgets & cost management', title: 'Understand resources for billing, budget and cost management',
    goal: 'Use AWS Budgets, Cost Explorer and the Pricing Calculator, understand Organizations consolidated billing, and use cost allocation tags with billing reports.',
    kw: /\b(budget|cost explorer|pricing calculator|cost and usage report|\bcur\b|consolidated billing|organizations|cost allocation tag|billing|tag)/,
    parts: [
      P('Budgets, Cost Explorer and the Pricing Calculator', 'Choose between AWS Budgets, AWS Cost Explorer and the AWS Pricing Calculator.',
        SEC('a04', [2]) + '<p>In short: <b>AWS Pricing Calculator</b> estimates cost <i>before</i> you build; <b>AWS Cost Explorer</b> analyses and forecasts what you <i>have</i> spent; <b>AWS Budgets</b> alerts (or even takes actions) when actual or forecast spend crosses a threshold. Billing support and pricing information live in the Billing and Cost Management console and on each service\'s public pricing page.</p>' +
        pro("Create a budget the day an account is opened. A $50 budget alert on a learning account has saved many students from a surprise bill.") + trap("Cost Explorer shows and forecasts costs but does not alert you. Alerts are AWS Budgets."),
        [['Get an email when forecast monthly spend exceeds $500:', 'AWS Budgets', ['AWS Cost Explorer', 'AWS Pricing Calculator', 'AWS Artifact'], 'Alerts.'],
         ['Estimate the cost of a design that does not exist yet:', 'AWS Pricing Calculator', ['AWS Cost Explorer', 'AWS Budgets', 'Cost and Usage Report'], 'Estimates.']],
        'clf-cost-tools'),
      P('Organizations, consolidated billing and cost allocation tags', 'Understand consolidated billing and how cost allocation tags relate to billing reports.',
        SEC('a04', [3]) + '<h3>Tags and reports</h3><p><b>Cost allocation tags</b> come in two types: <b>AWS-generated</b> tags (such as createdBy) and <b>user-defined</b> tags (such as Project or CostCenter). Either kind must be <b>activated</b> in the Billing console before it appears in Cost Explorer and in the <b>AWS Cost and Usage Report (CUR)</b> — the most detailed billing data, delivered to S3 for analysis. <b>Consolidated billing</b> in AWS Organizations gives one bill, combines usage for volume pricing tiers, and lets you allocate costs back to accounts.</p>' +
        pro("Make a Project or CostCenter tag mandatory (enforced with tag policies or SCPs) before the account count grows. Untagged spend is unallocatable spend.") + trap("Tags added to resources do not show up in billing reports until they are activated as cost allocation tags, and they apply only from that point forward."),
        [['What must you do before a Project tag appears in Cost Explorer?', 'Activate it as a cost allocation tag', ['Nothing', 'Open a support case', 'Enable AWS Config'], 'Activation in Billing.'],
         ['Main benefit of consolidated billing?', 'One bill with combined usage for volume discounts', ['Free support', 'No need for IAM', 'Automatic rightsizing'], 'AWS Organizations.']],
        'clf-billing')
    ],
    wrap: { recap: ['Pricing Calculator = estimate; Cost Explorer = analyse and forecast; Budgets = alerts and actions.', 'Organizations consolidated billing: one bill, combined volume pricing, shared RI/Savings Plans discounts, cost allocation by account.', 'Cost allocation tags: AWS-generated and user-defined; activate them to see them in reports.', 'Cost and Usage Report = most detailed line-item data in S3.'], lab: 'clf-d4-wrap' } });

  RK.add({ track: TR, id: '4.3', dom: 4, short: 'Technical resources & support', title: 'Identify AWS technical resources and AWS Support options',
    goal: 'Locate AWS documentation and technical resources, identify AWS Support plans and assistance options, and understand Trusted Advisor, AWS Health, Trust and Safety, AWS Partners and AWS Marketplace.',
    kw: /\b(support plan|basic support|business support|enterprise support|unified operations|developer support|tam|technical account manager|trusted advisor|health dashboard|health api|re:post|knowledge center|prescriptive guidance|whitepaper|partner|marketplace|professional services|trust and safety|abuse)/,
    parts: [
      P('Support plans and technical resources', 'Identify AWS Support plans and locate AWS documentation, whitepapers, blogs and technical resources.',
        '<h3>Support plans</h3><p><b>Basic Support</b> is included with every account: customer service for billing and account questions, documentation, whitepapers, re:Post and a core set of Trusted Advisor checks. Paid plans add technical support from AWS engineers: <b>AWS Business Support+</b> for production workloads, <b>AWS Enterprise Support</b> for business-critical workloads with a designated technical account manager (TAM) and proactive guidance, and <b>AWS Unified Operations</b> for mission-critical operations with the highest level of engagement. Cases are opened in the <b>AWS Support Center</b>.</p><h3>Self-service resources</h3><p>Official sites carry the <b>documentation</b>, <b>whitepapers</b> and <b>blogs</b>. <b>AWS Prescriptive Guidance</b> offers proven strategies and patterns, the <b>AWS Knowledge Center</b> answers common questions, and <b>AWS re:Post</b> is the community Q&A site moderated by AWS experts.</p>' +
        pro("Check re:Post and the Knowledge Center before opening a case — many \"why can't I…\" questions already have an accepted answer.") + trap("Support plan names changed over time; the current exam guide lists Basic Support, Business Support+, Enterprise Support and Unified Operations. A technical account manager (TAM) points to Enterprise-level support."),
        [['Which support level includes a designated technical account manager?', 'AWS Enterprise Support', ['Basic Support', 'AWS re:Post', 'AWS Free Tier'], 'TAM.'],
         ['Community Q&A site moderated by AWS experts:', 'AWS re:Post', ['AWS Artifact', 'AWS Health Dashboard', 'AWS Budgets'], 'Community.']],
        'clf-support'),
      P('Trusted Advisor, AWS Health, Trust and Safety, Partners and Marketplace', 'Identify the roles of Trusted Advisor, AWS Health, the Trust and Safety team, AWS Partners and AWS Marketplace.',
        SEC('a04', [5]) + '<h3>Who does what</h3><p><b>AWS Trusted Advisor</b> checks your environment against best practices for cost optimization, performance, security, fault tolerance and service limits. The <b>AWS Health Dashboard</b> and <b>AWS Health API</b> show events, outages and scheduled maintenance that affect your resources. The <b>AWS Trust and Safety team</b> handles reports of abuse of AWS resources (spam, attacks, malware). The <b>AWS Partner Network</b> includes consulting partners and system integrators, and independent software vendors (ISVs); partners gain training and certification, events and volume discounts. <b>AWS Marketplace</b> is the digital catalog of third-party software, with cost management, governance and entitlement features. <b>AWS Professional Services</b> and AWS solutions architects provide technical assistance from AWS itself.</p>' +
        pro("Subscribe to AWS Health events through EventBridge so scheduled maintenance on your instances becomes a ticket, not a surprise outage.") + trap("Abuse coming FROM an AWS resource (spam, attacks) is reported to the AWS Trust and Safety team — not to AWS Support."),
        [['An AWS IP address is attacking your website. Who do you report it to?', 'AWS Trust and Safety team', ['AWS Support Center billing', 'AWS Marketplace', 'Your TAM only'], 'Abuse reports.'],
         ['Which shows scheduled maintenance affecting your specific resources?', 'AWS Health Dashboard', ['AWS Trusted Advisor', 'AWS Artifact', 'Amazon Inspector'], 'Personalised health.']],
        'clf-d4-wrap')
    ],
    wrap: { recap: ['Plans: Basic (free) → Business Support+ → Enterprise Support (TAM) → Unified Operations; cases in the Support Center.', 'Self-help: documentation, whitepapers, blogs, Prescriptive Guidance, Knowledge Center, re:Post.', 'Trusted Advisor = best-practice checks (incl. cost); Health Dashboard/API = events affecting you; Trust and Safety = abuse reports.', 'AWS Partner Network (consulting partners, ISVs), AWS Marketplace, AWS Professional Services.'], lab: null } });

  RK.extra(TR, '3.8', [
    ['Which service sends bulk marketing email?', 'Amazon SES', ['Amazon SNS', 'Amazon Connect', 'Amazon SQS'], 'Simple Email Service.'],
    ['Route events from a SaaS app to a Lambda function by rules:', 'Amazon EventBridge', ['Amazon SQS', 'AWS X-Ray', 'Amazon WorkSpaces'], 'Event bus.'],
    ['Stream a single desktop application to users\' browsers:', 'Amazon AppStream 2.0', ['Amazon WorkSpaces', 'AWS Amplify', 'AWS IoT Core'], 'App streaming.'],
    ['Securely connect and manage millions of sensors:', 'AWS IoT Core', ['AWS Amplify', 'Amazon Connect', 'AWS CodeBuild'], 'IoT.'],
    ['Build and host a mobile app front end with sign-in:', 'AWS Amplify', ['Amazon Lightsail only', 'AWS X-Ray', 'Amazon SES'], 'Frontend web & mobile.'],
    ['Automate build, test and deploy stages on every commit:', 'AWS CodePipeline', ['AWS CloudTrail', 'AWS Config', 'Amazon Athena'], 'CI/CD.']
  ]);
  RK.extra(TR, '3.7', [
    ['Convert scanned forms into structured text and tables:', 'Amazon Textract', ['Amazon Polly', 'Amazon Lex', 'Amazon Kinesis'], 'Document text extraction.'],
    ['Detect the sentiment of customer reviews:', 'Amazon Comprehend', ['Amazon Rekognition', 'Amazon Transcribe', 'AWS Glue'], 'NLP.'],
    ['Turn text into lifelike speech:', 'Amazon Polly', ['Amazon Transcribe', 'Amazon Lex', 'Amazon Translate'], 'Text to speech.'],
    ['Catalog data in S3 and run ETL jobs without servers:', 'AWS Glue', ['Amazon Athena', 'Amazon Kinesis', 'Amazon Quick'], 'Data integration.'],
    ['Build generative AI apps on foundation models through an API:', 'Amazon Bedrock', ['Amazon Rekognition', 'AWS Glue', 'Amazon EMR'], 'Managed foundation models.'],
    ['Petabyte-scale data warehouse for analytics:', 'Amazon Redshift', ['Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon Lex'], 'Warehouse.']
  ]);
  RK.extra(TR, '4.3', [
    ['Which support plan is included with every AWS account at no cost?', 'Basic Support', ['AWS Business Support+', 'AWS Enterprise Support', 'AWS Unified Operations'], 'Free tier of support.'],
    ['Where do you open a technical support case?', 'AWS Support Center', ['AWS Artifact', 'AWS Marketplace', 'AWS re:Post only'], 'Support cases.'],
    ['Hire AWS\'s own consultants for a migration project:', 'AWS Professional Services', ['AWS Trust and Safety', 'AWS Marketplace only', 'Basic Support'], 'AWS experts.'],
    ['A benefit of becoming an AWS Partner:', 'Partner training, certification and events', ['Free AWS usage forever', 'No shared responsibility', 'Automatic compliance'], 'Partner benefits.'],
    ['Which category of Trusted Advisor check finds idle load balancers?', 'Cost optimization', ['Security', 'Service limits', 'Fault tolerance'], 'Idle resources cost money.'],
    ['Find proven step-by-step patterns for migrating workloads:', 'AWS Prescriptive Guidance', ['AWS Artifact', 'AWS Health API', 'AWS Budgets'], 'Strategies and patterns.']
  ]);
  RK.extra(TR, '3.1', [
    ['Which tool lets you define AWS infrastructure in Python or TypeScript?', 'AWS CDK', ['AWS Artifact', 'Amazon WorkSpaces', 'AWS Config'], 'Cloud Development Kit.'],
    ['A one-time task to look at a resource: which access method is fine?', 'The AWS Management Console', ['A full CloudFormation pipeline', 'A support case', 'Direct Connect'], 'One-off.'],
    ['What do the console, CLI and SDKs all use under the hood?', 'The same AWS APIs', ['Different permission systems', 'Separate accounts', 'Edge locations'], 'One API surface.'],
    ['Which describes infrastructure in YAML or JSON templates?', 'AWS CloudFormation', ['AWS Budgets', 'Amazon Inspector', 'AWS Health'], 'IaC.']
  ]);
})();
