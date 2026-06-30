import { Link } from 'react-router-dom';

export default function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p className="job-company">{job.company} — {job.location}</p>
      <p className="job-type">{job.type}{job.salary ? ` · ${job.salary}` : ''}</p>
      <p className="job-snippet">{job.description.slice(0, 120)}...</p>
      <Link to={`/jobs/${job._id}`} className="btn-link">View Details</Link>
    </div>
  );
}
