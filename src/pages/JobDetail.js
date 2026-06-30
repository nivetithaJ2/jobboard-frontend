import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/jobs/${id}`).then((res) => setJob(res.data));
  }, [id]);

  if (!job) return <p>Loading job details...</p>;

  return (
    <div className="job-detail">
      <h1>{job.title}</h1>
      <p className="job-company">{job.company} — {job.location}</p>
      <p className="job-type">{job.type}{job.salary ? ` · ${job.salary}` : ''}</p>

      <h3>Description</h3>
      <p>{job.description}</p>

      {job.requirements && (
        <>
          <h3>Requirements</h3>
          <p>{job.requirements}</p>
        </>
      )}

      {(!user || user.role === 'candidate') && (
        <Link to={`/jobs/${job._id}/apply`} className="btn-primary">
          {user ? 'Apply Now' : 'Login to Apply'}
        </Link>
      )}
    </div>
  );
}
