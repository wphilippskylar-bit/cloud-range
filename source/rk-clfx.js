/* Cloud Range — CLF-C02 extra test questions, written per task statement so every objective has 15+ on-topic questions. */
(function () {
  var RK = window.RK, TR = 'aws', X = function (id, list) { RK.extra(TR, id, list); };
  X('1.1', [
    ['Which advantage describes AWS lowering prices because of its huge combined usage?', 'Benefit from massive economies of scale', ['Stop guessing capacity', 'Go global in minutes', 'Increase speed and agility'], 'Aggregated usage.'],
    ['Deploying an application in a new country the same afternoon shows…', 'Go global in minutes', ['Economies of scale', 'Variable expense', 'Durability'], 'Global infrastructure.'],
    ['Closing your server room so staff can focus on products is…', 'Stop spending money running and maintaining data centers', ['Trade variable for fixed expense', 'Stop guessing capacity', 'High availability'], 'Undifferentiated heavy lifting.'],
    ['A team can try an idea for a few dollars and delete it the next day. Which benefit?', 'Agility', ['High availability', 'Durability', 'Data sovereignty'], 'Cheap, fast experimentation.'],
    ['What is the AWS Cloud value proposition in one line?', 'On-demand IT resources over the internet with pay-as-you-go pricing', ['Buying servers at a discount', 'Free hosting for all workloads', 'Outsourcing all security to AWS'], 'Cloud computing.'],
    ['Over-provisioning for peak demand all year is the problem solved by…', 'Stop guessing capacity', ['Economies of scale', 'Go global in minutes', 'Dedicated Hosts'], 'Scale with demand.']
  ]);
  X('1.3', [
    ['Which migration strategy moves an app to a SaaS product?', 'Repurchase', ['Rehost', 'Retain', 'Relocate'], 'Drop and shop.'],
    ['Keeping an application on premises for now because it is not ready to move is…', 'Retain', ['Retire', 'Rehost', 'Refactor'], 'Revisit later.'],
    ['Which AWS service automates lift-and-shift of physical and virtual servers?', 'AWS Application Migration Service', ['AWS Glue', 'Amazon Inspector', 'AWS Artifact'], 'Rehost tool.'],
    ['Which CAF perspective covers training staff and changing the culture?', 'People', ['Platform', 'Operations', 'Security'], 'People perspective.'],
    ['Which CAF perspective covers building an enterprise-grade hybrid cloud platform?', 'Platform', ['Business', 'Governance', 'People'], 'Technical capability.'],
    ['A program that funds and guides large migrations to AWS:', 'Migration Acceleration Program (MAP)', ['AWS Free Tier', 'AWS Budgets', 'AWS re:Post'], 'Migration resources.'],
    ['Which service tracks the progress of many application migrations in one place?', 'AWS Migration Hub', ['AWS Shield', 'Amazon Lex', 'AWS Backup'], 'Migration tracking.']
  ]);
  X('1.4', [
    ['Paying per hour only while instances run is an example of…', 'Variable cost', ['Fixed cost', 'Capital expenditure', 'Sunk cost'], 'Usage-based.'],
    ['Which on-premises cost is often forgotten in a TCO comparison?', 'Staff time to maintain and replace hardware', ['Data transfer into AWS', 'AWS Support Basic plan', 'IAM users'], 'Labour.'],
    ['Licence-included EC2 pricing means…', 'The software licence cost is built into the hourly price', ['You must bring your own licence', 'Licences are free', 'Only Linux is available'], 'Bundled.'],
    ['Which tool recommends smaller EC2 instance types based on usage?', 'AWS Compute Optimizer', ['AWS Artifact', 'Amazon Macie', 'AWS Organizations'], 'Rightsizing.'],
    ['Scheduling dev servers to stop every night mainly saves money through…', 'Automation', ['Economies of scale', 'Data sovereignty', 'Encryption'], 'Turn off idle resources.'],
    ['Why can the cloud lower costs for a company with seasonal demand?', 'It pays for peak capacity only during the peak', ['Prices never change', 'It removes all fixed costs forever', 'Servers are free in winter'], 'Elastic capacity.'],
    ['Moving from buying hardware to paying monthly shifts spending from…', 'Capital expenditure to operational expenditure', ['Opex to capex', 'Variable to fixed', 'Cloud to on-premises'], 'Capex → opex.']
  ]);
  X('3.1', [
    ['A script that creates users every day should use…', 'The AWS CLI or an SDK', ['The console only', 'A support case', 'AWS Artifact'], 'Programmatic access.'],
    ['Which is an example of programmatic access?', 'Calling AWS APIs from a Python program with an SDK', ['Clicking in the console', 'Reading a whitepaper', 'Using AWS re:Post'], 'APIs/SDKs/CLI.'],
    ['Why prefer infrastructure as code for production environments?', 'Repeatable, reviewable, version-controlled deployments', ['It is the only way to use AWS', 'It avoids IAM', 'It is always free'], 'Consistency.'],
    ['A company runs everything in its own virtualised data center. Deployment model?', 'On-premises (private cloud)', ['Cloud', 'Hybrid', 'Multi-cloud'], 'No public cloud.'],
    ['All workloads run on AWS with nothing on premises. Deployment model?', 'Cloud', ['Hybrid', 'On-premises', 'Edge'], 'All-in.'],
    ['Which evaluation suggests a repeatable process rather than a one-time operation?', 'The task will be repeated in several Regions every month', ['You are exploring a new service once', 'You need a screenshot', 'You are reading documentation'], 'Automate repetition.'],
    ['AWS CloudShell is…', 'A browser-based shell with the AWS CLI preinstalled', ['A desktop service', 'A firewall', 'A billing report'], 'Pre-authenticated CLI.']
  ]);
  X('3.2', [
    ['Do Availability Zones in a Region share a single point of failure?', 'No — they are isolated from each other', ['Yes, they share one power supply', 'Yes, one network', 'Only in us-east-1'], 'Independent infrastructure.'],
    ['Which is the largest unit of AWS global infrastructure?', 'Region', ['Availability Zone', 'Edge location', 'Data center'], 'Region → AZs → data centers.'],
    ['Why use multiple Regions for business continuity?', 'To keep running if an entire Region becomes unavailable', ['To lower IAM costs', 'Because AZs cannot be used', 'To avoid encryption'], 'Region-level resilience.'],
    ['Users in Asia complain about latency to an app in Virginia. Best global fix?', 'Deploy in an Asian Region and/or use CloudFront edge locations', ['Add a bigger instance in Virginia', 'Use Spot Instances', 'Enable MFA'], 'Closer to users.'],
    ['How many Availability Zones does a Region have (at minimum, for most Regions)?', 'Three or more', ['One', 'Exactly two', 'Ten'], 'Multiple isolated AZs.'],
    ['Which service uses the AWS global network and edge locations to speed up TCP/UDP traffic to your app?', 'AWS Global Accelerator', ['Amazon EBS', 'AWS Config', 'Amazon Macie'], 'Edge acceleration.'],
    ['Which factor is a valid reason to choose one Region over another?', 'Data residency requirements', ['The number of IAM users', 'The size of your S3 objects', 'Your password policy'], 'Compliance, latency, services, price.'],
    ['Edge locations outnumber Regions because…', 'They sit in many more cities to cache content close to users', ['They store databases', 'They replace AZs', 'They run IAM'], 'CDN points of presence.'],
    ['Placing EC2 instances in two AZs behind a load balancer achieves…', 'High availability', ['Data sovereignty', 'Lower storage cost', 'Encryption at rest'], 'Survive an AZ failure.'],
    ['Local Zones and Wavelength are used to…', 'Put AWS compute closer to specific cities or 5G networks for ultra-low latency', ['Store compliance reports', 'Replace Regions', 'Handle billing'], 'Edge infrastructure.'],
    ['Data stored in a Region stays there unless…', 'You copy or replicate it elsewhere', ['AWS moves it nightly', 'It exceeds 1 TB', 'You enable MFA'], 'You control data location.']
  ]);
  X('3.3', [
    ['Which service lets you deploy a web app by uploading code while AWS handles capacity and load balancing?', 'AWS Elastic Beanstalk', ['Amazon EKS', 'AWS Config', 'Amazon Athena'], 'Platform as a service.'],
    ['Simple fixed-price virtual servers for a small website:', 'Amazon Lightsail', ['AWS Outposts', 'Amazon Redshift', 'AWS Fargate'], 'Simplified VPS.'],
    ['GPU instances for training ML models belong to which family?', 'Accelerated computing', ['Storage optimized', 'General purpose', 'Memory optimized'], 'P/G/Trn.']
  ]);
  X('3.4', [
    ['A MySQL-compatible database built for the cloud with storage that grows automatically:', 'Amazon Aurora', ['Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon Redshift'], 'Cloud-native relational.'],
    ['Store user sessions in memory for microsecond access:', 'Amazon ElastiCache', ['Amazon S3 Glacier', 'Amazon RDS for Oracle', 'AWS Backup'], 'In-memory.'],
    ['Which database type uses tables with fixed schemas and SQL joins?', 'Relational', ['Key-value', 'Graph', 'Ledger'], 'RDS/Aurora.'],
    ['When would you run a database on EC2 instead of RDS?', 'When you need OS-level control or an engine/version RDS does not support', ['Always — it is cheaper to run', 'When you want automated backups', 'When you want less work'], 'Control vs management.'],
    ['A homogeneous migration (MySQL to Aurora MySQL) mainly needs…', 'AWS DMS', ['AWS SCT only', 'AWS Snowball only', 'Amazon Lex'], 'Same engine family.'],
    ['Which database is serverless and scales to virtually any number of requests?', 'Amazon DynamoDB', ['Amazon RDS on db.t3.micro', 'A database on EC2', 'Amazon Redshift'], 'NoSQL at scale.']
  ]);
  X('3.5', [
    ['Which component lets a private subnet reach the internet for updates without inbound access?', 'NAT gateway', ['Internet gateway', 'Security group', 'Route 53'], 'Outbound only.'],
    ['Security groups support which kind of rules?', 'Allow rules only', ['Deny rules only', 'Allow and deny', 'No rules'], 'Stateful allow-list.'],
    ['Which Route 53 routing policy sends users to the Region with the lowest latency?', 'Latency-based routing', ['Simple routing', 'Weighted routing', 'Geoproximity only'], 'Performance routing.'],
    ['Encrypted connection from on-premises to a VPC over the internet:', 'AWS Site-to-Site VPN', ['AWS Direct Connect', 'Amazon CloudFront', 'VPC peering'], 'IPsec tunnels.'],
    ['Connect individual remote workers securely to a VPC:', 'AWS Client VPN', ['AWS Direct Connect', 'Internet gateway', 'Amazon WorkSpaces only'], 'User VPN.'],
    ['Which decides where traffic leaving a subnet goes?', 'Route table', ['Security group', 'IAM policy', 'Network ACL'], 'Routing.'],
    ['A VPC exists in…', 'One Region, spanning its Availability Zones', ['One AZ only', 'All Regions', 'An edge location'], 'Regional.'],
    ['Network ACL rules are evaluated…', 'In order by rule number', ['Randomly', 'All at once with allow winning', 'Only for outbound traffic'], 'Lowest number first.'],
    ['Which service finds unintended network exposure of EC2 instances along with software vulnerabilities?', 'Amazon Inspector', ['AWS Artifact', 'AWS Budgets', 'Amazon Polly'], 'Vulnerability and reachability.'],
    ['Route 53 can register domain names. True or false?', 'True', ['False', 'Only .gov domains', 'Only through a partner'], 'Registrar + DNS.']
  ]);
  X('3.6', [
    ['Which S3 class keeps data in a single AZ at lower cost for re-creatable data?', 'S3 One Zone-IA', ['S3 Standard', 'S3 Glacier Deep Archive', 'S3 Intelligent-Tiering'], 'Single AZ.'],
    ['Archive class with millisecond retrieval for data accessed about once a quarter:', 'S3 Glacier Instant Retrieval', ['S3 Glacier Deep Archive', 'S3 One Zone-IA', 'Instance store'], 'Instant archive.'],
    ['How do you move an EBS volume\'s data to another Availability Zone?', 'Snapshot it and create a new volume from the snapshot', ['Detach and attach it across AZs', 'Copy it with Route 53', 'It replicates automatically to all AZs'], 'EBS is AZ-scoped.']
  ]);
  X('3.8', [
    ['Which service delivers one message to many subscribers (fan-out)?', 'Amazon SNS', ['Amazon SQS', 'AWS CodeBuild', 'Amazon AppStream 2.0'], 'Pub/sub.'],
    ['Which service runs a cloud contact center?', 'Amazon Connect', ['Amazon SES', 'Amazon Lex only', 'AWS IoT Core'], 'Contact center.'],
    ['Compile code and run tests in a managed environment:', 'AWS CodeBuild', ['AWS CodePipeline', 'AWS X-Ray', 'AWS Amplify'], 'Build service.']
  ]);
  X('2.1', [
    ['Under the shared responsibility model, who manages IAM users and permissions?', 'The customer', ['AWS', 'Shared equally', 'AWS Support'], 'Identity is yours.'],
    ['Which is AWS\'s responsibility for Amazon RDS?', 'Patching the database engine and underlying OS', ['Creating database users', 'Choosing who can connect', 'Classifying the data'], 'Managed service.']
  ]);
  X('2.3', [
    ['What should you do with root user access keys?', 'Not create them (delete any that exist)', ['Share them with admins', 'Rotate them weekly and use them daily', 'Store them in the code'], 'Root protection.'],
    ['Customer managed policies are…', 'Policies you create and can attach to many identities', ['Policies AWS maintains', 'Policies embedded in one user only', 'Service control policies'], 'Reusable, yours.']
  ]);
  X('2.4', [
    ['Which service protects web applications from common exploits with rules?', 'AWS WAF', ['Amazon Macie', 'AWS Artifact', 'AWS Backup'], 'Layer 7.'],
    ['Third-party security software for AWS is available in…', 'AWS Marketplace', ['AWS Artifact', 'IAM', 'AWS Budgets'], 'Marketplace.'],
    ['AWS Firewall Manager mainly helps…', 'Apply security rules consistently across many accounts', ['Encrypt S3 objects', 'Scan EC2 for vulnerabilities', 'Download compliance reports'], 'Central policy.']
  ]);
  X('1.2', [['Which pillar includes "make frequent, small, reversible changes"?', 'Operational excellence', ['Reliability', 'Cost optimization', 'Sustainability'], 'Operations practice.']]);
  X('3.7', [['Which service converts speech in recorded calls to text?', 'Amazon Transcribe', ['Amazon Polly', 'Amazon Lex', 'Amazon Comprehend'], 'Speech to text.']]);
  X('4.1', [['Which RI type can be exchanged for a different instance family?', 'Convertible Reserved Instance', ['Standard Reserved Instance', 'Spot Instance', 'Dedicated Host'], 'Flexibility for a smaller discount.']]);
})();
