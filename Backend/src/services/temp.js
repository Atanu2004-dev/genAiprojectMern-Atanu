const resume = `
John Whitfield
Software Engineer

CONTACT
Email: john.whitfield@example.com
Phone: (555) 234-8871
Location: Austin, TX

SUMMARY
Backend-focused software engineer with 5 years of experience building
scalable APIs and cloud-native applications. Comfortable working across
the stack, with a strong emphasis on clean architecture and testing.

EXPERIENCE

Backend Engineer — Nimbus Systems
Mar 2022 – Present
- Designed and maintained microservices handling 2M+ daily requests
- Migrated legacy monolith to a containerized architecture using Docker and Kubernetes
- Reduced average API response time by 40% through caching and query optimization
- Mentored two junior engineers on system design practices

Software Engineer — Brightline Labs
Jul 2019 – Feb 2022
- Built internal tooling for data pipeline monitoring using Node.js and PostgreSQL
- Implemented CI/CD pipelines that cut deployment time from 45 minutes to 8 minutes
- Collaborated with product team to ship 3 major feature releases per quarter

EDUCATION
B.S. in Computer Science
University of Texas at Austin, 2019

SKILLS
JavaScript, TypeScript, Node.js, Express, PostgreSQL, MongoDB, Docker,
Kubernetes, AWS, Git, REST APIs, GraphQL
`;

const selfDescription = `
I'm a curious, detail-oriented engineer who enjoys turning ambiguous
problems into clean, maintainable systems. I like working close to the
data layer and thinking through edge cases before they become bugs.
Outside of work, I contribute to a couple of open-source CLI tools and
spend weekends hiking or tinkering with a home server setup.
`;

const jobDescription = `
Backend Engineer — Mid to Senior Level

We're looking for a Backend Engineer to help design and scale the
services powering our core platform. You'll work closely with product
and infrastructure teams to build reliable, well-tested systems that
handle high traffic with low latency.

Responsibilities:
- Design, build, and maintain RESTful and GraphQL APIs
- Own services from design through deployment and monitoring
- Optimize database queries and system performance
- Participate in code reviews and architecture discussions
- Collaborate with frontend and DevOps teams on feature delivery

Requirements:
- 3+ years of backend development experience
- Strong knowledge of Node.js or a similar backend language
- Experience with relational and NoSQL databases
- Familiarity with containerization (Docker/Kubernetes) is a plus
- Good communication skills and a collaborative mindset
`;

module.exports = { resume, selfDescription, jobDescription };