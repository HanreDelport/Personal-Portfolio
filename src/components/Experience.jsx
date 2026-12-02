import TagList from './TagList'
import './Experience.css'

const JOBS = [
  {
    role: 'Inventory Management Systems Intern',
    org: 'Jericho Systems',
    date: '26 Mar 2026 – 31 Aug 2026',
    type: 'Part time',
    description:
      'Configuring and implementing an InvenTree (open-source inventory management system) instance, developing a comprehensive user manual, and providing technical support and training to employees. This role required me to collaborate with management and workshop staff while gaining a practical understanding of procurement, manufacturing, inventory management, and business operations.',
    tags: ['InvenTree', 'User manual', 'User Training', 'Technical Documentation','Technical support', 'Requirements Analysis', 'Data Migration', ],
  },
  {
    role: 'Vacation Student',
    org: 'RAiN Chartered Accountants Inc.',
    date: '24 Nov – 26 Nov 2025',
    type: 'Holiday Internship',
    description:
      "During RAINCATION, the vacation programme hosted by RAIN Chartered Accountants, I gained valuable experience by tackling a real-world business problem. We worked on a detailed case study that required us to analyze a company’s performance, assess its risks, interpret financial data, refine and evaluate large datasets, and design clear data dashboards, all while providing practical recommendations for improving its operations and sustainability",
    tags: ['Data analysis', 'Dashboards', 'Financial data', 'Risk assessment', 'Project Planning'],
  },
  {
    role: 'Electronics Technician',
    org: 'Jericho Systems',
    date: 'Nov 2024 – Oct 2025',
    type: 'School holidays',
    description:
      'Assisted with the assembly, trouble shooting and testing of electronic PCBs used in industrialized smart control systems. Worked on-site, where our team installed two smart pump controllers ensuring proper electrical wiring, safety compliance, and system connectivity',
    tags: ['PCB assembly', 'Soldering', 'Electronic Troubleshooting', 'Smart controller installation'],
  },
]

function Experience() {
  return (
    <ol className="timeline">
      {JOBS.map((job) => (
        <li key={`${job.org}-${job.date}`} className="timeline-item">
          <span className="timeline-dot" aria-hidden="true" />
          <article className="timeline-card">
            <p className="timeline-date">
              {job.date} <span className="timeline-type">· {job.type}</span>
            </p>
            <h4 className="timeline-role">{job.role}</h4>
            <p className="timeline-org">{job.org}</p>
            <p className="timeline-desc">{job.description}</p>
            <TagList tags={job.tags} color="purple" />
          </article>
        </li>
      ))}
    </ol>
  )
}

export default Experience