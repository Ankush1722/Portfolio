/**
 * Single source of truth for the DevOps capabilities map.
 *
 * Update this file when adding or removing skills.
 * `tier` controls visual hierarchy.
 * `span` controls the group's width on the 12-column grid.
 */

export type SkillTier = "primary" | "standard";

export type SkillGroupData = {
  id: string;
  title: string;
  tier: SkillTier;
  span: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroupData[] = [
  {
    id: "cloud-platforms",
    title: "Cloud Platforms & Infrastructure",
    tier: "primary",
    span: "lg:col-span-12",
    skills: [
      "Amazon Web Services (AWS)",
      "Google Cloud Platform (GCP)",
      "STC SCCC Cloud",
      "Oracle Cloud Infrastructure (OCI)",
      "Amazon EC2",
      "Amazon EKS",
      "Amazon ECS / Fargate",
      "Google Kubernetes Engine (GKE)",
      "Amazon S3",
      "Amazon RDS",
      "AWS Lambda",
      "AWS VPC",
      "VPC Endpoints",
      "NAT Gateway",
      "IAM & Security Groups",
      "Application Load Balancer",
      "CloudFront",
      "API Gateway",
      "AWS WAF",
      "GuardDuty",
      "AWS Systems Manager",
    ],
  },
  {
    id: "containers-orchestration",
    title: "Containers & Orchestration",
    tier: "primary",
    span: "lg:col-span-6",
    skills: [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Amazon EKS",
      "Google Kubernetes Engine (GKE)",
      "Amazon ECS",
      "Helm",
      "ArgoCD",
      "GitOps",
      "Container Registries",
      "Container Image Optimization",
    ],
  },
  {
    id: "cicd-automation",
    title: "CI/CD & Automation",
    tier: "primary",
    span: "lg:col-span-6",
    skills: [
      "Jenkins",
      "CircleCI",
      "GitHub Actions",
      "GitLab CI/CD",
      "Bitbucket Pipelines",
      "JFrog",
      "Ansible",
      "Bash Scripting",
      "Pipeline Optimization",
      "Docker BuildKit",
      "Automated Deployments",
      "Self-hosted Runners",
    ],
  },
  {
    id: "infrastructure-as-code",
    title: "Infrastructure as Code",
    tier: "primary",
    span: "lg:col-span-6",
    skills: [
      "Terraform",
      "Ansible",
      "Infrastructure Provisioning",
      "Cloud Networking",
      "VPC & Subnet Design",
      "Public & Private Subnets",
      "Load Balancing",
      "Environment Configuration",
      "Remote State Management",
      "Cloud Cost Optimization",
    ],
  },
  {
    id: "security",
    title: "DevSecOps & Security",
    tier: "standard",
    span: "lg:col-span-6",
    skills: [
      "AWS IAM",
      "AWS Secrets Manager",
      "Trivy",
      "SonarQube",
      "OWASP Dependency Check",
      "AWS GuardDuty",
      "AWS WAF",
      "Security Groups",
      "Credential Management",
      "Secure CI/CD Pipelines",
      "OIDC Authentication",
    ],
  },
  {
    id: "monitoring-observability",
    title: "Monitoring & Observability",
    tier: "standard",
    span: "lg:col-span-6",
    skills: [
      "Prometheus",
      "Grafana",
      "Loki",
      "ELK Stack",
      "AWS CloudWatch",
      "AWS CloudTrail",
      "New Relic",
      "SigNoz",
      "Centralized Logging",
      "Incident Troubleshooting",
      "Metrics & Alerting",
    ],
  },
  {
    id: "systems-databases",
    title: "Systems, Databases & Scripting",
    tier: "standard",
    span: "lg:col-span-6",
    skills: [
      "Linux (Ubuntu / RHEL)",
      "Windows",
      "Python",
      "Java",
      "Shell Scripting",
      "MySQL",
      "PostgreSQL",
      "OracleDB",
      "Amazon RDS",
      "Redis",
      "Valkey",
      "RabbitMQ",
      "Amazon SQS",
    ],
  },
  {
    id: "version-control",
    title: "Version Control & Collaboration",
    tier: "standard",
    span: "lg:col-span-12",
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "Bitbucket",
      "Pull Requests",
      "Code Reviews",
      "Branching Strategies",
      "Technical Documentation",
    ],
  },
];

/** Derived statistics — no manually maintained counts. */
export const CORE_AREA_COUNT = SKILL_GROUPS.length;

export const TECHNOLOGY_COUNT = new Set(
  SKILL_GROUPS.flatMap((group) => group.skills)
).size;

/** Short stack preview shown in the profile section. */
export const PRIMARY_STACK = [
  "AWS",
  "GCP",
  "Kubernetes",
  "Docker",
  "Terraform",
  "CI/CD",
  "ArgoCD",
  "Observability",
];
