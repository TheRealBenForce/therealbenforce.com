export interface ExperienceEntry {
  company: string
  position: string
  duration: string
  summary: string
  highlights: string[]
}

export const experience: ExperienceEntry[] = [
  {
    company: 'The Vanguard Group',
    position: 'Lead SOAR Developer | Security Operations Center',
    duration: 'November 2025 — Present',
    summary: '',
    highlights: []
  },
  {
    company: 'The Vanguard Group',
    position: 'DevSecOps Assurance Expert | Global Enterprise Security',
    duration: 'March 2023 — November 2025',
    summary:
      'Led static application security testing (SAST) and unified vulnerability management (UVM) initiatives.',
    highlights: [
      'Cut false positives in hardcoded credential scans by more than 80% by tuning SAST queries.',
      'Aligned teams across security domains on an 18-month roadmap for unified vulnerability management.',
      'Built infrastructure as code to map cloud security findings to business applications based on risk.',
      'Evaluated security platforms and recommended tools to improve detection and response.'
    ]
  },
  {
    company: 'The Vanguard Group',
    position: 'Solutions Consultant | Workplace Experience and Architecture',
    duration: 'February 2022 — March 2023',
    summary:
      'Used data analysis and user experience research to improve employee IT workflows.',
    highlights: [
      'Deployed fixes that addressed 85% of negative feedback submitted through the employee Service Portal.',
      'Led a study that identified why password reset incidents rose 25% during the pandemic and stayed above baseline. Implemented fixes for four of the 11 priority findings.',
      'Led discussions with stakeholders on self-service password reset options.'
    ]
  },
  {
    company: 'The Vanguard Group',
    position: 'Senior Platform Engineer | End User Computing',
    duration: 'April 2019 — February 2022',
    summary:
      'Engineered and maintained VMware Anywhere Workspace for virtual desktop infrastructure (VDI) and more than 10,000 corporate and employee-owned mobile devices.',
    highlights: [
      'Cut VDI delivery lead time by 22% while enabling a 300% increase in delivery volume.',
      'Built ServiceNow integrations for Workspace ONE and adapted operational workflows to support a global hybrid workforce during the pandemic.',
      'Set up infrastructure health monitoring with Splunk and PagerDuty APIs.',
      'Evaluated cloud options for virtual desktops, including VMware Cloud on AWS, Amazon WorkSpaces, and Horizon on Azure.'
    ]
  },
  {
    company: 'The Vanguard Group',
    position: 'Hybrid Cloud Infrastructure Engineer | Chief Technology Office',
    duration: 'September 2016 — April 2019',
    summary:
      'Built and operated shared hybrid cloud services across a multi-account AWS environment, including DNS, NTP, Active Directory, network peering, routing, and outbound traffic through Palo Alto firewalls.',
    highlights: [
      'Enabled one-click infrastructure deployments by writing AWS CloudFormation templates and Bamboo CI/CD specifications in Java and YAML.',
      'Defined infrastructure health metrics using Amazon CloudWatch logs and metrics alongside telemetry from on-premises systems.',
      'Built Python functions in AWS Lambda to aggregate data across AWS accounts.',
      'Mentored fintech product teams on cloud adoption and modernization.'
    ]
  },
  {
    company: 'The Vanguard Group',
    position: 'Systems Operations Analyst | Global Technology Office',
    duration: 'May 2014 — September 2016',
    summary:
      'Administered more than 5,000 Windows servers worldwide across physical, VMware ESXi, and Hyper-V platforms. Supported incident management using ITIL practices.',
    highlights: [
      'Cut average detection time for service account lockouts by more than 90% by automating alerts.',
      'Served as the primary engineer for enterprise file shares and home directories used by more than 15,000 people.',
      'Migrated an enterprise FTP environment from IIS 6 and 7 to IIS 8 and used Splunk to monitor IIS logs for incident response and traffic analysis.',
      'Automated routine operational tasks using PowerShell.'
    ]
  },
  {
    company: 'The Vanguard Group',
    position: 'Software Testing Administrator | Corporate Strategy',
    duration: 'July 2012 — May 2014',
    summary:
      'Managed annual testing cycles for investment reporting systems and new in-house applications.',
    highlights: [
      'Worked with business teams, developers, and database administrators to define requirements and shape application designs.',
      'Trained mutual fund reporting teams on tools and processes to improve testing standards and consistency.',
      'Led a process improvement initiative using DMAIC to update the CAT Test Readiness Review.'
    ]
  }
]
