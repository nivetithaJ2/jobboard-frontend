import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import JobCard from '../components/JobCard';

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.get('/jobs').then((res) => setFeatured(res.data.slice(0, 6)));
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Find Your Next Opportunity</h1>
        <p>Browse thousands of job openings or post a job in minutes.</p>
        <Link to="/jobs" className="btn-primary">Browse Jobs</Link>
      </section>

      <section className="featured">
        <h2>Featured Job Openings</h2>
        <div className="job-grid">
          {featured.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      </section>
    </div>
  );
}
