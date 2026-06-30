import { useEffect, useState } from 'react';
import api from '../api';

export default function CandidateDashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    api.get('/applications/mine').then((res) => setApplications(res.data));
  }, []);

  return (
    <div className="dashboard">
      <h1>My Applications</h1>
      {applications.length === 0 && <p>You haven't applied to any jobs yet.</p>}
      <ul className="applicant-list">
        {applications.map((app) => (
          <li key={app._id}>
            <strong>{app.job.title}</strong> at {app.job.company} ({app.job.location})
            <br />
            Status: <span className={`status status-${app.status.toLowerCase()}`}>{app.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
