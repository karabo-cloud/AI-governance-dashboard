import { Module } from "@/types/module";

export const modules: Module[] = [
  {
    id: "module-1",
    title: "Get AI Ready",
    description:
      "Establish the foundational governance structures and policies your organisation needs before deploying AI.",
    steps: [
      {
        id: "m1-s1",
        title: "Brief your governing body",
        why: "Your governing body must understand AI's strategic implications to provide effective oversight. Without leadership alignment, AI initiatives lack the authority and accountability structures needed for responsible deployment.",
        how: "Schedule a dedicated session with your board or executive team. Prepare a concise brief covering what AI is, how your organisation plans to use it, associated risks, and regulatory landscape. Use plain language and concrete examples relevant to your sector. Follow up with a written summary and agreed next steps.",
        example:
          "A financial services firm held a 90-minute board briefing using three real-world AI case studies from competitors. The board approved an AI oversight mandate and assigned a non-executive director as AI sponsor within four weeks.",
      },
      {
        id: "m1-s2",
        title: "Develop an AI strategy",
        why: "A clear AI strategy ensures your investments align with business objectives and ethical principles, preventing ad-hoc adoption that creates fragmented risk.",
        how: "Facilitate a strategic planning workshop with senior stakeholders. Map current AI use, identify high-value opportunities, define success metrics, and establish ethical guardrails. Document the strategy and seek board sign-off. Review annually or when material changes occur.",
        example:
          "A retail organisation conducted a two-day offsite with department heads and produced a three-year AI strategy prioritising customer experience, supply chain optimisation, and fraud detection—each with defined KPIs and risk thresholds.",
      },
      {
        id: "m1-s3",
        title: "Understand your role in the AI supply chain",
        why: "Organisations often occupy multiple roles—developer, deployer, user—each carrying distinct legal and ethical obligations under emerging AI regulation.",
        how: "Map every AI tool and system your organisation uses or builds. For each, determine whether you are the developer, deployer, or end user. Review your contractual obligations with AI vendors. Document your supply chain position and update it as new tools are adopted.",
        example:
          "A healthcare provider discovered it was simultaneously an AI deployer (using a vendor's diagnostic tool) and a data provider (supplying training data to a research partner). This mapping revealed gaps in their data processing agreements.",
      },
      {
        id: "m1-s4",
        title: "Develop an AI governance framework and policy",
        why: "A governance framework creates the structural accountability needed to manage AI responsibly at scale, ensuring decisions are made consistently and documented appropriately.",
        how: "Draft a framework that covers AI oversight roles, decision-making processes, risk assessment requirements, and escalation paths. Align it with existing governance structures (e.g., risk committees). Circulate for stakeholder input, then formalise it with executive approval.",
        example:
          "A professional services firm built their AI governance framework by adapting their existing data governance structure, adding an AI Risk Register, an AI Ethics Panel, and quarterly review checkpoints for all AI systems in production.",
      },
      {
        id: "m1-s5",
        title: "Implement an Acceptable Use of AI policy",
        why: "Without clear boundaries, employees may use AI tools in ways that expose the organisation to legal, reputational, or operational risk—including sharing confidential data with public AI systems.",
        how: "Draft a policy specifying permitted and prohibited AI uses, approved tools, data handling rules, disclosure obligations, and consequences for non-compliance. Make it practical with worked examples. Distribute to all staff, require acknowledgement, and provide training.",
        example:
          "A law firm developed an Acceptable Use policy after discovering that junior associates were using a public AI chatbot to draft client documents. The policy specified approved AI tools, prohibited sharing of client data, and required disclosure of AI use in deliverables.",
      },
    ],
  },
  {
    id: "module-2",
    title: "Secure and Protect AI Resources",
    description:
      "Build the security infrastructure and processes to protect your AI systems, data, and organisation from threats.",
    steps: [
      {
        id: "m2-s1",
        title: "Create an AI register and assessment",
        why: "You cannot govern what you cannot see. A centralised AI register gives you visibility over all AI systems, enabling risk-based oversight and regulatory compliance.",
        how: "Design a register that captures system name, purpose, vendor, data inputs, risk level, owner, and review date. Conduct an inventory exercise across all departments. Classify each system by risk level using a defined methodology. Assign ownership and schedule regular reviews.",
        example:
          "A manufacturing company created an AI register in a shared spreadsheet, then migrated to a dedicated governance tool. Their initial audit uncovered 23 AI systems—12 more than leadership had known about, including two processing personal employee data without a privacy impact assessment.",
      },
      {
        id: "m2-s2",
        title: "Define and maintain data sources",
        why: "AI systems are only as reliable as the data they use. Poor data quality, undocumented sources, or legally non-compliant data creates compounding risks across every AI output.",
        how: "Document all data sources feeding your AI systems. Assess each for quality, accuracy, bias risk, and legal basis for use. Establish data governance standards including lineage tracking, quality checks, and refresh schedules. Assign data stewards for ongoing maintenance.",
        example:
          "A recruitment firm mapped data sources for their AI screening tool and discovered they were using historical hiring data from 2010–2015—a period with documented gender imbalance. They retrained the model with curated, balanced datasets and implemented ongoing bias monitoring.",
      },
      {
        id: "m2-s3",
        title: "Prevent unauthorised access to sensitive information",
        why: "AI systems often have broad access to organisational data. Without access controls, a compromised AI system or prompt injection attack could expose highly sensitive information.",
        how: "Apply least-privilege access principles to all AI systems. Review and restrict API permissions. Implement role-based access controls. Audit AI system access logs regularly. Ensure AI tools cannot access data beyond what is strictly necessary for their function.",
        example:
          "A professional services firm discovered their AI assistant had read access to the entire SharePoint environment, including partner compensation files and unreleased M&A documents. They implemented scoped access tokens and reduced the AI's data access by 94%.",
      },
      {
        id: "m2-s4",
        title: "Establish an incident response process",
        why: "AI incidents—from biased outputs to data breaches caused by AI systems—require a specialised response process that accounts for the unique characteristics of AI failures.",
        how: "Define what constitutes an AI incident. Create a tiered severity framework. Draft response playbooks for common scenarios (data leakage, biased decision, system failure). Assign incident response roles. Test the process with a tabletop exercise. Establish reporting lines to regulators where required.",
        example:
          "An insurer developed an AI incident playbook after their claims AI made a series of discriminatory decisions. The playbook included immediate suspension protocols, root cause analysis templates, and a customer remediation framework that was tested in a simulation before going live.",
      },
      {
        id: "m2-s5",
        title: "Apply supplementary measures such as encryption",
        why: "AI systems process and store sensitive data at scale. Technical security measures are essential to protect this data from interception, exfiltration, or unauthorised use.",
        how: "Encrypt data at rest and in transit for all AI systems. Implement tokenisation or anonymisation for training data where possible. Use secure enclaves for particularly sensitive AI workloads. Conduct regular security assessments including penetration testing of AI APIs and interfaces.",
        example:
          "A healthtech company implemented end-to-end encryption for their diagnostic AI, including encrypted model weights, secure inference endpoints, and anonymised training data pipelines. This enabled them to demonstrate compliance during a regulatory audit and win a public sector contract.",
      },
    ],
  },
  {
    id: "module-3",
    title: "Manage AI",
    description:
      "Operationalise your AI governance through the right people, processes, training, and cost management.",
    steps: [
      {
        id: "m3-s1",
        title: "Choose the right team for AI governance",
        why: "Effective AI governance requires diverse expertise—legal, technical, ethical, and operational. A poorly structured team creates blind spots that lead to governance failures.",
        how: "Define the roles needed for AI governance in your organisation (e.g., AI Lead, Legal Counsel, Data Protection Officer, Ethics Advisor). Assess current capability gaps. Decide whether to hire, train existing staff, or engage external advisors. Establish a cross-functional AI governance committee with clear terms of reference.",
        example:
          "A media company formed an AI Governance Committee with representatives from Legal, Engineering, Editorial, and HR. They appointed their CTO as executive sponsor and engaged an external AI ethics advisor for 20 days per year to provide independent challenge.",
      },
      {
        id: "m3-s2",
        title: "Manage an AI training programme for people",
        why: "Technology alone cannot deliver responsible AI. People at every level need appropriate AI literacy to make good decisions, identify risks, and use AI tools effectively.",
        how: "Segment your workforce by role and define the AI knowledge and skills each segment needs. Design or procure training for each segment—from board-level awareness to technical deep dives. Track completion. Assess effectiveness. Update training as AI capabilities and regulations evolve.",
        example:
          "A bank developed a three-tier training programme: a 30-minute e-learning for all staff covering AI basics and acceptable use; a half-day workshop for managers on AI risk and governance; and a two-day technical programme for the data science team. Completion was tracked via their LMS with mandatory annual refreshes.",
      },
      {
        id: "m3-s3",
        title: "Create a dedicated sandbox environment",
        why: "Testing AI systems in production environments creates unacceptable risks. A sandbox enables safe experimentation, evaluation, and validation before deployment.",
        how: "Provision an isolated environment that mirrors production infrastructure but uses synthetic or anonymised data. Define clear rules for what can be tested in the sandbox. Establish a review and approval process for moving AI systems from sandbox to production. Document all testing conducted.",
        example:
          "A logistics company built an AI sandbox using containerised infrastructure and synthetic shipping data. New AI models were required to complete a six-week sandbox evaluation including accuracy benchmarks, bias testing, and security scanning before production approval.",
      },
      {
        id: "m3-s4",
        title: "Manage AI costs",
        why: "AI costs can scale unexpectedly. Without cost governance, AI investments can significantly exceed budgets, particularly with consumption-based pricing models used by major AI providers.",
        how: "Establish cost attribution for all AI systems. Set budget thresholds and alerts. Review AI spend quarterly against business value delivered. Implement guardrails (e.g., token limits, rate limiting) to prevent cost spikes. Negotiate enterprise agreements with key vendors where usage is significant.",
        example:
          "A scale-up discovered their AI API costs had grown 400% in three months due to an inefficient prompt design and lack of caching. They implemented a cost dashboard, set per-team budgets, introduced prompt optimisation standards, and reduced monthly AI spend by 60% while maintaining performance.",
      },
    ],
  },
  {
    id: "module-4",
    title: "Govern AI",
    description:
      "Access Michalsons' comprehensive AI governance resources and tools to complete your governance journey.",
    isExternal: true,
    externalUrl: "https://www.michalsons.com",
    steps: [
      {
        id: "m4-s1",
        title: "Document AI governance policies",
        why: "Documented policies create the institutional memory and accountability trail required for regulatory compliance and effective governance.",
        how: "Consolidate all AI governance decisions, standards, and procedures into formal policy documents. Establish a policy lifecycle (drafting, review, approval, publication, scheduled review). Store policies in an accessible, version-controlled location.",
        example:
          "An enterprise created a Policy Hub with six core AI governance policies, each with a named owner, approval date, and 12-month review cycle. Policies were published on the intranet and referenced in staff contracts.",
      },
      {
        id: "m4-s2",
        title: "Enforce AI governance policies",
        why: "Policies without enforcement are merely aspirational. Effective enforcement creates the accountability structures that make governance real.",
        how: "Embed policy requirements into workflows and system controls where possible. Define consequences for non-compliance. Conduct regular compliance audits. Report on AI governance compliance to the board. Create a culture where policy adherence is valued and violations are addressed fairly and consistently.",
        example:
          "A technology company embedded AI policy compliance checks into their software development lifecycle—no AI feature could be deployed without a completed AI Risk Assessment and sign-off from the AI Governance team. This gate was enforced in their CI/CD pipeline.",
      },
    ],
  },
];
