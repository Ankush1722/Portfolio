/**
 * Original technical articles based on Ankushdeep Singh's
 * DevOps and cloud infrastructure engineering experience.
 *
 * Posts are maintained locally as static data and rendered at build time.
 */

export type Topic = {
  id: string;
  label: string;
};

export type BlogBlock =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] };

export type Blog = {
  slug: string;
  title: string;
  topic: string;
  date: string;
  author: string;
  readingTime: string;
  excerpt: string;
  popular?: boolean;
  body: BlogBlock[];
};

export const TOPICS: Topic[] = [
  { id: "all", label: "All" },
  { id: "cloud", label: "Cloud Infrastructure" },
  { id: "devops", label: "DevOps & CI/CD" },
  { id: "kubernetes", label: "Kubernetes" },
  { id: "engineering", label: "Engineering" },
];

export const BLOGS: Blog[] = [
  {
    slug: "optimizing-ci-cd-pipelines-with-docker-buildkit",
    title: "From 5 Minutes to Under a Minute: Optimizing CI/CD Pipelines",
    topic: "devops",
    date: "2026-12-03",
    author: "Ankushdeep Singh",
    readingTime: "7 min read",
    excerpt:
      "A slow build pipeline affects every deployment. Here's how Docker BuildKit and Dockerfile optimization helped reduce a CI/CD pipeline's runtime from approximately five minutes to 40–50 seconds.",
    popular: true,
    body: [
      {
        kind: "paragraph",
        text: "CI/CD pipelines are a critical part of modern software delivery. When a pipeline takes several minutes to build and package an application, that delay adds up across development, testing, and deployment cycles. Improving build performance is therefore more than a convenience: it makes the feedback loop faster.",
      },
      {
        kind: "heading",
        text: "Identifying the bottleneck",
      },
      {
        kind: "paragraph",
        text: "In one of my CI/CD optimization efforts, the pipeline was taking approximately five minutes to complete. Rather than treating the pipeline as a single step, I focused on the container build process and the way the Dockerfile handled dependencies and build layers.",
      },
      {
        kind: "heading",
        text: "Using Docker BuildKit",
      },
      {
        kind: "paragraph",
        text: "Docker BuildKit provides a more efficient build engine with features that help reduce unnecessary work. Combined with Dockerfile improvements, it can make builds faster and more predictable.",
      },
      {
        kind: "list",
        items: [
          "Use dependency layers effectively so unchanged dependencies can be reused.",
          "Structure Dockerfile instructions to improve cache utilization.",
          "Avoid copying unnecessary files into the build context.",
          "Use BuildKit capabilities where they provide a practical benefit.",
          "Keep build steps focused and avoid repeating expensive operations.",
        ],
      },
      {
        kind: "heading",
        text: "The result",
      },
      {
        kind: "paragraph",
        text: "After optimizing the Docker build process and Dockerfile, the pipeline runtime was reduced from approximately five minutes to around 40–50 seconds. This significantly shortened the build feedback cycle.",
      },
      {
        kind: "heading",
        text: "Lessons learned",
      },
      {
        kind: "paragraph",
        text: "Pipeline optimization starts with identifying where time is actually being spent. Improving the container build process, making better use of caching, and keeping build contexts lean can have a meaningful impact without requiring a complete redesign of the CI/CD architecture.",
      },
    ],
  },
  {
    slug: "reducing-aws-nat-gateway-dependency-with-vpc-endpoints",
    title: "Reducing NAT Gateway Dependency with AWS VPC Endpoints",
    topic: "cloud",
    date: "2026-12-03",
    author: "Ankushdeep Singh",
    readingTime: "8 min read",
    excerpt:
      "NAT Gateway processing can become a significant part of cloud networking costs. Explore how S3 gateway endpoints and interface endpoints can provide private access to AWS services.",
    popular: true,
    body: [
      {
        kind: "paragraph",
        text: "NAT Gateways are commonly used to allow resources in private subnets to access external services. They are useful, but traffic processing charges can become significant in environments where workloads frequently communicate with AWS services.",
      },
      {
        kind: "heading",
        text: "Understanding the traffic",
      },
      {
        kind: "paragraph",
        text: "Before changing the network architecture, it is important to understand which services are generating traffic through the NAT Gateway. Container image pulls, object storage access, logging, and other AWS service integrations are useful places to investigate.",
      },
      {
        kind: "heading",
        text: "Choosing the right endpoints",
      },
      {
        kind: "paragraph",
        text: "VPC endpoints allow supported AWS services to be reached without routing that service traffic through a NAT Gateway. There are two main endpoint types relevant to this approach.",
      },
      {
        kind: "list",
        items: [
          "Gateway endpoints: commonly used for Amazon S3 and DynamoDB.",
          "Interface endpoints: powered by AWS PrivateLink and used for services such as ECR API, ECR Docker, CloudWatch Logs, and Secrets Manager.",
          "Private DNS: can allow supported service names to resolve to endpoint network interfaces.",
          "Security groups and endpoint policies: help control which resources can communicate through the endpoints.",
        ],
      },
      {
        kind: "heading",
        text: "Applying the approach to container workloads",
      },
      {
        kind: "paragraph",
        text: "In an EKS environment, private nodes need access to container registries and supporting AWS services. ECR API and ECR Docker interface endpoints, together with the required S3 access, provide a private path for image retrieval. CloudWatch Logs can also be accessed through an interface endpoint.",
      },
      {
        kind: "paragraph",
        text: "During my implementation, I prioritized ECR, S3, and CloudWatch Logs connectivity. I reused the existing endpoint and node security group rather than introducing an additional security group, keeping the network changes focused.",
      },
      {
        kind: "heading",
        text: "Validation matters",
      },
      {
        kind: "paragraph",
        text: "An endpoint configuration should be validated from the workloads that depend on it. I verified the container image pull after configuring the ECR and S3 connectivity. The successful pull confirmed that the image retrieval path was working.",
      },
      {
        kind: "heading",
        text: "Cost optimization without compromising connectivity",
      },
      {
        kind: "paragraph",
        text: "VPC endpoints can reduce eligible traffic routed through NAT Gateways, but they are not automatically cheaper in every environment. Interface endpoints have hourly and data processing charges, so traffic volume, service usage, endpoint availability zones, and existing NAT costs should all be considered before expanding the design.",
      },
      {
        kind: "heading",
        text: "Key takeaway",
      },
      {
        kind: "paragraph",
        text: "Cloud cost optimization should begin with traffic visibility and measured changes. VPC endpoints provide a practical way to improve private connectivity and reduce unnecessary NAT Gateway processing when the workload and cost model justify them.",
      },
    ],
  },
  {
    slug: "redis-to-valkey-migration-with-minimal-downtime",
    title: "Redis to Valkey: Planning a Migration with Minimal Downtime",
    topic: "engineering",
    date: "2026-12-03",
    author: "Ankushdeep Singh",
    readingTime: "7 min read",
    excerpt:
      "A practical look at migrating from Redis to Valkey using custom scripting, validation, and a controlled migration process designed to minimize service disruption.",
    popular: true,
    body: [
      {
        kind: "paragraph",
        text: "Infrastructure decisions are not only about performance and availability. Licensing and long-term maintainability also matter. The transition from Redis to Valkey is one example of how a technology change can involve both operational and business considerations.",
      },
      {
        kind: "heading",
        text: "Why consider Valkey?",
      },
      {
        kind: "paragraph",
        text: "Valkey is an open-source, high-performance key-value datastore that is compatible with the Redis ecosystem. For teams evaluating their datastore strategy, it offers an alternative worth considering while maintaining familiarity with many existing Redis workflows.",
      },
      {
        kind: "heading",
        text: "Migration planning",
      },
      {
        kind: "paragraph",
        text: "A datastore migration needs more planning than simply replacing an endpoint or changing a container image. Applications depend on connection behavior, data structures, persistence settings, and operational characteristics.",
      },
      {
        kind: "list",
        items: [
          "Review existing Redis usage and application dependencies.",
          "Identify compatibility requirements and configuration differences.",
          "Plan how data will be transferred and validated.",
          "Prepare application connection and configuration changes.",
          "Define a rollback approach before switching production traffic.",
        ],
      },
      {
        kind: "heading",
        text: "Using custom migration scripts",
      },
      {
        kind: "paragraph",
        text: "In my migration work, I used custom scripting to support the transition and automate parts of the process. Scripting helped make the migration steps repeatable and reduced the amount of manual intervention required.",
      },
      {
        kind: "heading",
        text: "Minimizing downtime",
      },
      {
        kind: "paragraph",
        text: "The migration was approached with a focus on minimizing service disruption. Careful sequencing, data validation, and coordination around the application cutover are important when changing a datastore that production services depend on.",
      },
      {
        kind: "heading",
        text: "What to validate",
      },
      {
        kind: "list",
        items: [
          "Application connectivity to the new datastore.",
          "Read and write behavior for the data structures in use.",
          "Authentication and access configuration.",
          "Persistence and recovery behavior.",
          "Application health after the migration and traffic switch.",
        ],
      },
      {
        kind: "heading",
        text: "The outcome",
      },
      {
        kind: "paragraph",
        text: "The migration was completed with minimal downtime and supported a reduction in licensing costs. The key lesson was that a successful datastore migration depends on preparation, repeatable automation, and application-level validation rather than only infrastructure changes.",
      },
    ],
  },
  {
    slug: "building-kubernetes-platforms-with-terraform-and-gitops",
    title: "Building Kubernetes Platforms with Terraform and GitOps",
    topic: "kubernetes",
    date: "2026-12-03",
    author: "Ankushdeep Singh",
    readingTime: "8 min read",
    excerpt:
      "Lessons from working with AWS EKS and Google Kubernetes Engine: infrastructure provisioning, private cluster access, node management, and automated deployments.",
    popular: true,
    body: [
      {
        kind: "paragraph",
        text: "Kubernetes provides a consistent platform for running containerized workloads, but operating a cluster reliably requires more than deploying applications. Infrastructure provisioning, network access, node configuration, and repeatable delivery processes all need to work together.",
      },
      {
        kind: "heading",
        text: "Infrastructure as code with Terraform",
      },
      {
        kind: "paragraph",
        text: "I have worked with Kubernetes infrastructure across AWS EKS and Google Kubernetes Engine. Terraform helps define and manage the underlying cloud resources in a repeatable way, including networking and cluster-related infrastructure.",
      },
      {
        kind: "list",
        items: [
          "Define cloud networking and cluster resources as code.",
          "Keep environment-specific configuration organized.",
          "Use remote state and locking to coordinate infrastructure changes.",
          "Review infrastructure changes before applying them.",
          "Keep access to cluster resources controlled through cloud IAM.",
        ],
      },
      {
        kind: "heading",
        text: "Private cluster access and node management",
      },
      {
        kind: "paragraph",
        text: "Private Kubernetes environments introduce additional operational requirements. Deployment runners and administrative tools need an approved network path to the cluster API. Node pools also need suitable machine sizing, labels, and workload placement policies.",
      },
      {
        kind: "paragraph",
        text: "In my work, this included configuring private GKE access from a runner VM, managing node pools, and working with EKS managed node groups. These details are important because cluster availability alone does not guarantee that workloads can be scheduled or deployments can reach the API.",
      },
      {
        kind: "heading",
        text: "Automating application delivery",
      },
      {
        kind: "paragraph",
        text: "Infrastructure provisioning and application delivery are separate workflows. CI/CD pipelines can build container images, publish them to a registry, and deploy them to Kubernetes using controlled environment-specific configuration.",
      },
      {
        kind: "list",
        items: [
          "Build and tag container images through CI/CD.",
          "Publish images to the appropriate container registry.",
          "Use self-hosted runners when private network access is required.",
          "Separate development and production deployment environments.",
          "Use Helm and ArgoCD where appropriate for repeatable Kubernetes deployments and GitOps workflows.",
        ],
      },
      {
        kind: "heading",
        text: "Why GitOps helps",
      },
      {
        kind: "paragraph",
        text: "GitOps makes the desired application state declarative and reviewable. With tools such as ArgoCD, changes can be managed through version-controlled configuration instead of relying entirely on manual cluster operations.",
      },
      {
        kind: "heading",
        text: "Operational lessons",
      },
      {
        kind: "paragraph",
        text: "A reliable Kubernetes platform is built from several connected pieces: infrastructure as code, secure cluster access, correctly configured nodes, container delivery, and deployment automation. Treating these as one operational system makes environments easier to maintain and troubleshoot.",
      },
    ],
  },
];

const byNewest = (a: Blog, b: Blog) => b.date.localeCompare(a.date);

export const getBlogs = (topic = "all"): Blog[] =>
  BLOGS.filter((blog) => topic === "all" || blog.topic === topic).sort(byNewest);

export const getBlog = (slug: string): Blog | undefined =>
  BLOGS.find((blog) => blog.slug === slug);

export const getPopularReads = (excludeSlug?: string): Blog[] =>
  BLOGS.filter((blog) => blog.popular && blog.slug !== excludeSlug);

export const getTopicLabel = (id: string): string =>
  TOPICS.find((topic) => topic.id === id)?.label ?? id;

/** Short form — "15 Feb 25" — kept locale-fixed so SSR and client agree. */
export const formatDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "2-digit",
    timeZone: "UTC",
  });
