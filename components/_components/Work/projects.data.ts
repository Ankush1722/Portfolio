/**
 * DevOps engineering case studies based on real infrastructure,
 * automation, cloud migration, and operational work.
 */

export type ShotGroup = "product" | "auth" | "marketing";

export type Shot = {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
  group: ShotGroup;
};

export type DocBlock = {
  heading: string;
  body: string;
  points?: string[];
};

export type DocChapter = {
  id: string;
  label: string;
  blocks: DocBlock[];
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  status: string;
  stack: string[];
  facts: { label: string; value: string }[];
  shots: Shot[];
  chapters: DocChapter[];
  access: {
    grants: string[];
  };
};

export const SHOT_GROUPS: { id: ShotGroup; label: string }[] = [
  { id: "product", label: "Architecture" },
  { id: "auth", label: "Implementation" },
  { id: "marketing", label: "Operations" },
];

const EMPTY_SHOTS: Shot[] = [];

export const PROJECTS: Project[] = [
  // 1. GCP Production Infrastructure & Private GKE
  {
    slug: "gcp-production-infrastructure-private-gke",
    name: "GCP Production Infrastructure & Private GKE",
    tagline: "Provisioning secure production infrastructure on Google Cloud",
    summary:
      "Designed and provisioned a production-oriented GCP environment using Terraform and Ansible. The infrastructure includes a custom VPC, private GKE cluster, Cloud NAT, bastion host, self-hosted GitHub Actions runner, Artifact Registry integration, workload identity-based secrets management, and Google Cloud load-balancing resources.",
    year: "2026",
    role: "Cloud & DevOps Engineering",
    status: "Production Infrastructure",
    stack: [
      "Google Cloud",
      "Terraform",
      "Ansible",
      "GKE",
      "Kubernetes",
      "GitHub Actions",
      "Artifact Registry",
      "Cloud NAT",
      "Secret Manager",
      "External Secrets Operator",
      "Workload Identity",
      "GKE Gateway API",
    ],
    facts: [
      { label: "Cloud provider", value: "Google Cloud" },
      { label: "Orchestration", value: "Private GKE" },
      { label: "Provisioning", value: "Terraform + Ansible" },
      { label: "CI/CD", value: "GitHub Actions" },
    ],
    shots: EMPTY_SHOTS,
    chapters: [
      {
        id: "overview",
        label: "Overview",
        blocks: [
          {
            heading: "Production infrastructure requirements",
            body:
              "A production Kubernetes environment needs controlled network access, private worker nodes, reliable outbound connectivity, secure automation, and a clear separation between infrastructure identities and workload identities.",
          },
          {
            heading: "Engineering scope",
            body:
              "The project focused on building the underlying GCP infrastructure and deployment foundations. Terraform manages cloud infrastructure, while Ansible provisions supporting virtual machines and their configurations.",
            points: [
              "Custom VPC and subnet architecture",
              "Private GKE cluster and node pool",
              "Cloud Router and Cloud NAT",
              "Bastion host for controlled administrative access",
              "Self-hosted GitHub Actions runner",
              "Artifact Registry integration",
              "External Secrets Operator and Secret Manager",
              "Google Cloud load-balancing resources",
            ],
          },
          {
            heading: "Scope boundaries",
            body:
              "This case study documents the infrastructure foundation. Application workload deployment, application-specific health checks, and additional private connectivity services were outside the documented scope of this infrastructure implementation.",
          },
        ],
      },
      {
        id: "architecture",
        label: "Architecture",
        blocks: [
          {
            heading: "Network and private Kubernetes architecture",
            body:
              "A custom VPC provides the network foundation for the environment. Private GKE nodes operate without public IP addresses, while Cloud Router and Cloud NAT provide outbound connectivity where required.",
            points: [
              "Custom VPC and subnet configuration",
              "Private GKE nodes and cluster endpoint access controls",
              "Cloud Router for dynamic routing integration",
              "Cloud NAT for outbound connectivity",
              "Bastion VM for administrative access",
            ],
          },
          {
            heading: "Infrastructure automation",
            body:
              "Terraform manages the cloud infrastructure resources and their dependencies. Ansible handles configuration of supporting virtual machines, including the bastion host and GitHub Actions runner.",
            points: [
              "Terraform-managed infrastructure",
              "Reusable environment configuration through variables",
              "Ansible-based VM provisioning",
              "Separate infrastructure and machine-configuration responsibilities",
            ],
          },
          {
            heading: "CI/CD and workload identity",
            body:
              "A self-hosted GitHub Actions runner provides a deployment execution environment with access to the required GCP resources. Workload Identity and Secret Manager integration support Kubernetes workloads that need access to secrets.",
            points: [
              "GitHub Actions self-hosted runner",
              "Artifact Registry access for container images",
              "External Secrets Operator integration",
              "Secret Manager as the external secret source",
              "Workload Identity for workload authentication",
            ],
          },
          {
            heading: "External access and load balancing",
            body:
              "The environment includes Google Cloud load-balancing resources built around a global IP address, Certificate Manager, certificate map, and the GKE Gateway API.",
          },
        ],
      },
      {
        id: "implementation",
        label: "Implementation",
        blocks: [
          {
            heading: "Terraform infrastructure provisioning",
            body:
              "Terraform was used to define and provision the GCP networking and Kubernetes infrastructure. Environment-specific values were kept in configuration variables to make the setup easier to maintain and adapt.",
            points: [
              "VPC and subnet provisioning",
              "Cloud Router and Cloud NAT configuration",
              "Private GKE cluster and node pool",
              "Supporting load-balancing resources",
            ],
          },
          {
            heading: "Bastion and runner configuration",
            body:
              "Ansible was used to provision and configure the supporting virtual machines. The bastion provides an administrative access path, while the self-hosted GitHub Actions runner provides a controlled environment for CI/CD execution.",
          },
          {
            heading: "Registry and deployment access",
            body:
              "The runner was configured with the required permissions to interact with GCP services and support deployment workflows. Artifact Registry provides the container image registry integration for the Kubernetes environment.",
          },
          {
            heading: "Secrets integration",
            body:
              "External Secrets Operator was integrated with Google Secret Manager. Workload Identity provides an identity-based authentication mechanism for workloads that need to retrieve secrets, avoiding the need to embed long-lived service account credentials in application configuration.",
          },
          {
            heading: "Validation and testing",
            body:
              "Infrastructure changes were supported by Terraform plan-based checks and Ansible smoke tests. Additional verification commands were documented to inspect the provisioned infrastructure and troubleshoot common setup issues.",
            points: [
              "Terraform formatting and validation",
              "Terraform plan-based infrastructure checks",
              "Ansible provisioning and smoke tests",
              "GKE connectivity and configuration verification",
              "Identity and permissions verification",
            ],
          },
        ],
      },
      {
        id: "outcomes",
        label: "Engineering Outcomes",
        blocks: [
          {
            heading: "Repeatable infrastructure provisioning",
            body:
              "Terraform and Ansible establish a repeatable approach for creating cloud resources and configuring supporting virtual machines, reducing reliance on undocumented manual setup.",
          },
          {
            heading: "Private Kubernetes foundation",
            body:
              "Private GKE nodes, controlled endpoint access, and Cloud NAT provide a network foundation that separates cluster administration from general workload connectivity.",
          },
          {
            heading: "Identity-based access and secrets",
            body:
              "The separation of runner, infrastructure, and workload identities provides a clearer access model. Workload Identity and Secret Manager integration support secret retrieval without distributing long-lived credentials to workloads.",
          },
          {
            heading: "Documented infrastructure validation",
            body:
              "Terraform checks, Ansible smoke tests, and infrastructure verification commands provide repeatable ways to validate provisioning and investigate configuration issues.",
          },
        ],
      },
    ],
    access: {
      grants: [
        "GCP VPC and private GKE infrastructure",
        "Terraform and Ansible provisioning",
        "Self-hosted GitHub Actions runner setup",
        "Artifact Registry integration",
        "External Secrets Operator and Workload Identity",
        "GKE Gateway API and load-balancing configuration",
        "Infrastructure validation and troubleshooting",
      ],
    },
  },

  // 2. Kubernetes Infrastructure & GitOps
  {
    slug: "kubernetes-infrastructure-gitops",
    name: "Kubernetes Infrastructure & GitOps",
    tagline: "Building and operating cloud-native Kubernetes environments",
    summary:
      "Infrastructure engineering across AWS EKS and Google Kubernetes Engine, covering cluster provisioning, node management, private networking, infrastructure as code, and GitOps-based application delivery.",
    year: "Not specified",
    role: "DevOps Engineering",
    status: "Cloud Infrastructure",
    stack: [
      "AWS EKS",
      "GKE",
      "Terraform",
      "ArgoCD",
      "Kubernetes",
      "Helm",
      "Docker",
    ],
    facts: [
      { label: "Cloud platforms", value: "AWS + GCP" },
      { label: "Orchestration", value: "Kubernetes" },
      { label: "Infrastructure", value: "Terraform" },
      { label: "Deployment model", value: "GitOps" },
    ],
    shots: EMPTY_SHOTS,
    chapters: [
      {
        id: "overview",
        label: "Overview",
        blocks: [
          {
            heading: "Infrastructure requirements",
            body:
              "Cloud-native workloads need reliable cluster infrastructure, predictable deployments, and secure connectivity between application components. The work involved operating Kubernetes environments across AWS and GCP while keeping infrastructure definitions repeatable.",
          },
          {
            heading: "Engineering scope",
            body:
              "The focus was on infrastructure provisioning and the operational foundations required to run workloads on managed Kubernetes platforms.",
            points: [
              "AWS EKS and Google Kubernetes Engine environments",
              "Terraform-managed cloud infrastructure",
              "Managed node groups and Kubernetes node configuration",
              "Private cluster connectivity and network planning",
              "ArgoCD and Helm-based application delivery",
            ],
          },
        ],
      },
      {
        id: "architecture",
        label: "Architecture",
        blocks: [
          {
            heading: "Cloud infrastructure",
            body:
              "Terraform provides a repeatable approach to provisioning cloud resources. Managed Kubernetes services provide the control plane and workload orchestration, while worker nodes run containerized applications.",
            points: [
              "AWS EKS and GKE as managed Kubernetes platforms",
              "VPC networking and private subnet configuration",
              "Managed node pools and workload scheduling",
              "Container images delivered through cloud registries",
            ],
          },
          {
            heading: "GitOps delivery",
            body:
              "ArgoCD provides a GitOps workflow for deploying and reconciling Kubernetes application resources. Helm is used to package and configure Kubernetes applications.",
            points: [
              "Git-based deployment configuration",
              "Helm chart-based application installation",
              "ArgoCD application synchronization",
              "Kubernetes workload and scheduling troubleshooting",
            ],
          },
        ],
      },
      {
        id: "implementation",
        label: "Implementation",
        blocks: [
          {
            heading: "Infrastructure provisioning",
            body:
              "Terraform was used to define cloud infrastructure and Kubernetes-related resources. Cluster configuration and node group requirements were handled as part of the environment setup and upgrade work.",
          },
          {
            heading: "Cluster operations",
            body:
              "Operational work included node capacity and pod scheduling investigations, Kubernetes version compatibility, managed node group configuration, and application deployment troubleshooting.",
          },
          {
            heading: "Deployment management",
            body:
              "ArgoCD and Helm were used as part of the application delivery workflow, keeping deployment configuration aligned with the desired Kubernetes state.",
          },
        ],
      },
      {
        id: "outcomes",
        label: "Engineering Outcomes",
        blocks: [
          {
            heading: "Repeatable infrastructure",
            body:
              "Infrastructure as code and managed Kubernetes services provide a consistent foundation for provisioning and maintaining cloud-native environments.",
          },
          {
            heading: "Controlled application delivery",
            body:
              "GitOps-based deployment workflows make application configuration and desired cluster state easier to review and manage.",
          },
        ],
      },
    ],
    access: {
      grants: [
        "Infrastructure provisioning with Terraform",
        "AWS EKS and GKE cluster operations",
        "Kubernetes node and workload troubleshooting",
        "ArgoCD and Helm-based application delivery",
      ],
    },
  },

  // 3. CI/CD & Deployment Automation
  {
    slug: "cicd-deployment-automation",
    name: "CI/CD & Deployment Automation",
    tagline: "Automating application delivery across cloud environments",
    summary:
      "Engineering CI/CD workflows using GitHub Actions, CircleCI, and Jenkins, with container image builds, registry integration, self-hosted runners, environment-specific deployments, and automated release processes.",
    year: "Not specified",
    role: "DevOps Engineering",
    status: "CI/CD Automation",
    stack: [
      "GitHub Actions",
      "CircleCI",
      "Jenkins",
      "Docker",
      "AWS ECR",
      "GCP Artifact Registry",
      "Bash",
    ],
    facts: [
      { label: "CI/CD platforms", value: "3" },
      { label: "Build technology", value: "Docker" },
      { label: "Execution", value: "Self-hosted" },
      { label: "Deployment", value: "Automated" },
    ],
    shots: EMPTY_SHOTS,
    chapters: [
      {
        id: "overview",
        label: "Overview",
        blocks: [
          {
            heading: "The delivery challenge",
            body:
              "Application delivery requires consistent build environments, reliable image publishing, and controlled deployment across development and production environments. The work focused on automating these steps and reducing unnecessary pipeline overhead.",
          },
          {
            heading: "Engineering scope",
            body:
              "The implementation covered multiple CI/CD platforms and deployment targets, with an emphasis on repeatability, environment separation, and secure credentials.",
            points: [
              "GitHub Actions, CircleCI, and Jenkins workflows",
              "Docker image builds and container registry publishing",
              "Self-hosted CI/CD runners",
              "Branch-based deployment workflows",
              "Environment-specific variables and secrets",
            ],
          },
        ],
      },
      {
        id: "architecture",
        label: "Architecture",
        blocks: [
          {
            heading: "Pipeline workflow",
            body:
              "Source code changes trigger CI/CD workflows. The pipeline builds container images, applies the required tags, authenticates with the container registry, and publishes images for deployment.",
            points: [
              "Git-based workflow triggers",
              "Docker BuildKit and optimized image builds",
              "Container registry authentication and publishing",
              "Deployment execution through runners",
            ],
          },
          {
            heading: "Environment separation",
            body:
              "Development and production deployments use environment-specific configuration, runner selection, and secrets to keep deployment settings separated.",
            points: [
              "Branch-based deployment conditions",
              "GitHub Actions environments",
              "Self-hosted runner labels",
              "Environment-scoped variables and secrets",
            ],
          },
        ],
      },
      {
        id: "implementation",
        label: "Implementation",
        blocks: [
          {
            heading: "Build optimization",
            body:
              "Dockerfile improvements and Docker BuildKit were used to optimize CI/CD build execution. One documented pipeline optimization reduced runtime from approximately five minutes to around 40–50 seconds.",
            points: [
              "Docker layer and build-context optimization",
              "BuildKit-based image building",
              "Container image tagging and publishing",
              "Build and deployment workflow refinement",
            ],
          },
          {
            heading: "Automated deployment",
            body:
              "Deployment workflows were configured to select the appropriate runner and environment based on the source branch, then execute deployment steps against the intended infrastructure.",
          },
          {
            heading: "Credential handling",
            body:
              "Cloud authentication and deployment credentials were handled through environment-specific secrets and identity-based access where supported.",
          },
        ],
      },
      {
        id: "outcomes",
        label: "Engineering Outcomes",
        blocks: [
          {
            heading: "Faster pipeline execution",
            body:
              "A documented optimization reduced a CI/CD pipeline from approximately five minutes to 40–50 seconds through Docker build and pipeline improvements.",
          },
          {
            heading: "More consistent deployments",
            body:
              "Automated workflows reduced reliance on manual deployment steps and provided clearer separation between development and production releases.",
          },
        ],
      },
    ],
    access: {
      grants: [
        "CI/CD workflow design and troubleshooting",
        "Docker build and image optimization",
        "Self-hosted runner configuration",
        "Environment-specific deployment automation",
      ],
    },
  },

  // 4. Cloud Networking & Cost Optimization
  {
    slug: "cloud-networking-cost-optimization",
    name: "Cloud Networking & Cost Optimization",
    tagline: "Improving cloud connectivity while reducing network overhead",
    summary:
      "Cloud networking and cost optimization work across AWS and GCP, including VPC design, private connectivity, NAT Gateway traffic analysis, VPC endpoints, and infrastructure migration planning.",
    year: "Not specified",
    role: "Cloud & DevOps Engineering",
    status: "Cloud Networking",
    stack: [
      "AWS VPC",
      "GCP VPC",
      "NAT Gateway",
      "VPC Endpoints",
      "Terraform",
      "Amazon S3",
      "Amazon ECR",
    ],
    facts: [
      { label: "Cloud platforms", value: "AWS + GCP" },
      { label: "Network design", value: "VPC" },
      { label: "Optimization", value: "Private access" },
      { label: "Provisioning", value: "Terraform" },
    ],
    shots: EMPTY_SHOTS,
    chapters: [
      {
        id: "overview",
        label: "Overview",
        blocks: [
          {
            heading: "The networking challenge",
            body:
              "Cloud workloads need secure and reliable access to managed services. Routing service traffic through NAT Gateways can introduce additional data-processing costs, particularly when workloads frequently access cloud-native services.",
          },
          {
            heading: "Engineering scope",
            body:
              "The work involved reviewing cloud network architecture, identifying traffic that could use private connectivity, and planning infrastructure changes across AWS and GCP.",
            points: [
              "AWS VPC and subnet architecture",
              "NAT Gateway traffic and cost analysis",
              "S3 gateway endpoint configuration",
              "Interface endpoints for selected AWS services",
              "GCP VPC and Cloud NAT infrastructure",
              "Terraform-managed networking resources",
            ],
          },
        ],
      },
      {
        id: "architecture",
        label: "Architecture",
        blocks: [
          {
            heading: "AWS private connectivity",
            body:
              "VPC endpoints provide private connectivity between workloads and supported AWS services. Gateway endpoints can handle S3 and DynamoDB traffic, while interface endpoints support services such as ECR, CloudWatch Logs, STS, and Secrets Manager.",
            points: [
              "S3 and DynamoDB gateway endpoints",
              "ECR API and Docker registry interface endpoints",
              "CloudWatch Logs and other selected service endpoints",
              "Endpoint subnet and security group planning",
            ],
          },
          {
            heading: "GCP networking",
            body:
              "The GCP networking work included VPC and subnet configuration, Cloud Router, and Cloud NAT for private VM and GKE workloads that require outbound connectivity.",
          },
        ],
      },
      {
        id: "implementation",
        label: "Implementation",
        blocks: [
          {
            heading: "Traffic and cost analysis",
            body:
              "Cloud cost reports were reviewed to identify NAT Gateway processing as an area for optimization. The approach prioritized moving eligible AWS service traffic to private VPC endpoints.",
          },
          {
            heading: "Endpoint migration",
            body:
              "The AWS endpoint rollout included S3 gateway connectivity and interface endpoints for selected services. Existing security group arrangements were preferred to avoid unnecessary security group proliferation.",
            points: [
              "Prioritized ECR connectivity and S3 access",
              "Configured CloudWatch Logs connectivity",
              "Validated container image pulls after endpoint changes",
              "Deferred lower-priority endpoints where appropriate",
            ],
          },
          {
            heading: "Infrastructure as code",
            body:
              "Terraform was used to manage cloud networking resources and support repeatable infrastructure changes across environments.",
          },
        ],
      },
      {
        id: "outcomes",
        label: "Engineering Outcomes",
        blocks: [
          {
            heading: "Reduced dependency on NAT processing",
            body:
              "Private service connectivity provides a path to reduce eligible traffic routed through NAT Gateways. Endpoint changes were validated through successful container image pulls.",
          },
          {
            heading: "More deliberate cloud spending",
            body:
              "Cost analysis helped prioritize network changes based on observed service usage and processing costs rather than making infrastructure changes without a cost baseline.",
          },
        ],
      },
    ],
    access: {
      grants: [
        "Cloud network architecture and connectivity",
        "NAT Gateway cost investigation",
        "AWS VPC endpoint configuration",
        "GCP VPC and Cloud NAT infrastructure",
      ],
    },
  },

  // 5. Monitoring & Observability
  {
    slug: "monitoring-observability",
    name: "Monitoring & Observability",
    tagline: "Improving visibility into infrastructure and application health",
    summary:
      "Observability engineering across cloud and Kubernetes environments using metrics, dashboards, centralized logging, and monitoring platforms to support operational visibility and incident troubleshooting.",
    year: "Not specified",
    role: "DevOps Engineering",
    status: "Observability",
    stack: [
      "Prometheus",
      "Grafana",
      "CloudWatch",
      "SigNoz",
      "New Relic",
      "Loki",
      "ELK Stack",
    ],
    facts: [
      { label: "Monitoring", value: "Metrics" },
      { label: "Visualization", value: "Grafana" },
      { label: "Logging", value: "Centralized" },
      { label: "Coverage", value: "Cloud + K8s" },
    ],
    shots: EMPTY_SHOTS,
    chapters: [
      {
        id: "overview",
        label: "Overview",
        blocks: [
          {
            heading: "The operational challenge",
            body:
              "Distributed applications and cloud infrastructure generate metrics, logs, and events across multiple services. Without centralized visibility, identifying the source of an issue can require checking multiple systems manually.",
          },
          {
            heading: "Engineering scope",
            body:
              "The observability work covers monitoring platforms, infrastructure metrics, centralized logging, and operational troubleshooting.",
            points: [
              "Prometheus metrics collection",
              "Grafana dashboards and visualization",
              "AWS CloudWatch monitoring and logs",
              "SigNoz observability deployment",
              "New Relic infrastructure monitoring",
              "Loki and ELK-based logging workflows",
            ],
          },
        ],
      },
      {
        id: "architecture",
        label: "Architecture",
        blocks: [
          {
            heading: "Metrics and dashboards",
            body:
              "Prometheus provides a metrics collection foundation, while Grafana supports dashboarding and visualization. Cloud-native monitoring services complement this setup for infrastructure-specific telemetry.",
          },
          {
            heading: "Logs and observability",
            body:
              "Centralized logging platforms help collect and inspect logs from applications and infrastructure. SigNoz and New Relic provide additional observability capabilities across monitored environments.",
          },
        ],
      },
      {
        id: "implementation",
        label: "Implementation",
        blocks: [
          {
            heading: "Monitoring infrastructure",
            body:
              "Monitoring components were deployed and operated across cloud infrastructure, including containerized observability services and their supporting configurations.",
          },
          {
            heading: "Operational troubleshooting",
            body:
              "Metrics, logs, and monitoring data were used as part of infrastructure investigation and troubleshooting workflows.",
            points: [
              "Infrastructure and workload visibility",
              "Centralized log inspection",
              "Monitoring service deployment and maintenance",
              "Operational issue investigation",
            ],
          },
        ],
      },
      {
        id: "outcomes",
        label: "Engineering Outcomes",
        blocks: [
          {
            heading: "Improved operational visibility",
            body:
              "Monitoring and logging platforms provide a more centralized view of infrastructure and application behavior, helping engineers investigate issues using available telemetry.",
          },
          {
            heading: "More structured troubleshooting",
            body:
              "Combining metrics, dashboards, and logs supports a more consistent approach to identifying and investigating infrastructure problems.",
          },
        ],
      },
    ],
    access: {
      grants: [
        "Metrics collection and dashboarding",
        "Centralized logging and log investigation",
        "Observability platform operations",
        "Infrastructure troubleshooting",
      ],
    },
  },

  // 6. DevSecOps & Infrastructure Security
  {
    slug: "devsecops-infrastructure-security",
    name: "DevSecOps & Infrastructure Security",
    tagline: "Integrating security controls into infrastructure and delivery",
    summary:
      "Security-focused DevOps engineering involving cloud identity and access management, secure CI/CD workflows, container image scanning, code quality checks, dependency analysis, and secrets management.",
    year: "Not specified",
    role: "DevSecOps Engineering",
    status: "Infrastructure Security",
    stack: [
      "AWS IAM",
      "OIDC",
      "Secrets Manager",
      "Trivy",
      "SonarQube",
      "OWASP Dependency Check",
      "Jenkins",
    ],
    facts: [
      { label: "Security focus", value: "DevSecOps" },
      { label: "Image scanning", value: "Trivy" },
      { label: "Code analysis", value: "SonarQube" },
      { label: "Identity", value: "IAM + OIDC" },
    ],
    shots: EMPTY_SHOTS,
    chapters: [
      {
        id: "overview",
        label: "Overview",
        blocks: [
          {
            heading: "Security in the delivery lifecycle",
            body:
              "Security checks are most useful when they are part of the normal development and deployment process. This work focused on integrating security tooling and access controls into CI/CD and cloud infrastructure workflows.",
          },
          {
            heading: "Engineering scope",
            body:
              "The security work covered identity management, secret handling, vulnerability scanning, and automated checks in CI/CD pipelines.",
            points: [
              "AWS IAM roles and permissions",
              "OIDC-based CI/CD authentication",
              "Secrets Manager integration",
              "Trivy container image scanning",
              "SonarQube code quality analysis",
              "OWASP Dependency Check",
            ],
          },
        ],
      },
      {
        id: "architecture",
        label: "Architecture",
        blocks: [
          {
            heading: "Identity and access",
            body:
              "Cloud IAM controls define which identities and workloads can access infrastructure and services. OIDC-based authentication can allow CI/CD workflows to assume cloud roles without relying on long-lived static credentials.",
          },
          {
            heading: "Pipeline security",
            body:
              "Security tools are integrated into the build and delivery process to inspect application code, dependencies, and container images before deployment.",
            points: [
              "SonarQube for code analysis",
              "Trivy for container image scanning",
              "OWASP Dependency Check for dependency analysis",
              "Approval gates in deployment workflows",
            ],
          },
        ],
      },
      {
        id: "implementation",
        label: "Implementation",
        blocks: [
          {
            heading: "Secure CI/CD",
            body:
              "Jenkins pipelines were configured with security tooling and approval stages, integrating checks into the application delivery process before publishing and deploying container images.",
          },
          {
            heading: "Cloud credentials",
            body:
              "IAM permissions and secret management were used to control access to cloud resources and sensitive deployment configuration. OIDC was used where supported to establish workload identity without depending on static credentials.",
          },
          {
            heading: "Infrastructure hardening",
            body:
              "Infrastructure security work also included access review, service configuration, and hardening activities as part of operational maintenance and incident recovery.",
          },
        ],
      },
      {
        id: "outcomes",
        label: "Engineering Outcomes",
        blocks: [
          {
            heading: "Earlier security feedback",
            body:
              "Integrating code, dependency, and container scanning into CI/CD workflows makes security findings available during the delivery process rather than relying only on post-deployment review.",
          },
          {
            heading: "Improved access control",
            body:
              "IAM, secrets management, and identity-based authentication provide more controlled ways for automation and workloads to access cloud resources.",
          },
        ],
      },
    ],
    access: {
      grants: [
        "Cloud IAM and workload identity",
        "Secure CI/CD pipeline design",
        "Container and dependency scanning",
        "Secrets management and infrastructure hardening",
      ],
    },
  },
];

export const getProject = (slug: string): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);

export const getShotsByGroup = (project: Project, group: ShotGroup): Shot[] =>
  project.shots.filter((shot) => shot.group === group);
