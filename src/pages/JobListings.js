import { useEffect, useState } from 'react';
import api from '../api';
import JobCard from '../components/JobCard';

export default function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');

  async function fetchJobs() {
    const params = {};
    if (search) params.search = search;
    if (location) params.location = location;
    if (type) params.type = type;
    const res = await api.get('/jobs', { params });
    setJobs(res.data);
  }

  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    fetchJobs();
  }

  return (
    <div className="listings-page">
      <h1>Job Openings</h1>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by title, company, keyword..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
        </select>
        <button type="submit" className="btn-primary">Search</button>
      </form>

      <div className="job-grid">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
        {jobs.length === 0 && <p>No jobs found matching your search.</p>}
      </div>
    </div>
  );
}
