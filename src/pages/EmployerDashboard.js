import { useEffect, useState } from 'react';
import api from '../api';

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '', company: '', location: '', type: 'Full-time', salary: '', description: '', requirements: '',
  });
  const [applicantsByJob, setApplicantsByJob] = useState({});
  const [activeJobId, setActiveJobId] = useState(null);

  function loadJobs() {
    api.get('/jobs/employer/mine').then((res) => setJobs(res.data));
  }

  useEffect(() => {
    loadJobs();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handlePostJob(e) {
    e.preventDefault();
    await api.post('/jobs', form);
    setForm({ title: '', company: '', location: '', type: 'Full-time', salary: '', description: '', requirements: '' });
    setShowForm(false);
    loadJobs();
  }

  async function viewApplicants(jobId) {
    setActiveJobId(jobId);
    const res = await api.get(`/applications/job/${jobId}`);
    setApplicantsByJob({ ...applicantsByJob, [jobId]: res.data });
  }

  async function updateStatus(appId, status, jobId) {
    await api.put(`/applications/${appId}/status`, { status });
    viewApplicants(jobId);
  }

  async function deleteJob(jobId) {
    if (!window.confirm('Delete this job posting?')) return;
    await api.delete(`/jobs/${jobId}`);
    loadJobs();
  }

  return (
    <div className="dashboard">
      <h1>Employer Dashboard</h1>
      <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Post a New Job'}
      </button>

      {showForm && (
        <form className="job-form" onSubmit={handlePostJob}>
          <input name="title" placeholder="Job Title" value={form.title} onChange={handleChange} required />
          <input name="company" placeholder="Company Name" value={form.company} onChange={handleChange} required />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
          <select name="type" value={form.type} onChange={handleChange}>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Internship</option>
          </select>
          <input name="salary" placeholder="Salary (optional)" value={form.salary} onChange={handleChange} />
          <textarea name="description" placeholder="Job Description" value={form.description} onChange={handleChange} required />
          <textarea name="requirements" placeholder="Requirements" value={form.requirements} onChange={handleChange} />
          <button type="submit" className="btn-primary">Publish Job</button>
        </form>
      )}

      <h2>My Job Postings</h2>
      {jobs.map((job) => (
        <div className="dashboard-job" key={job._id}>
          <h3>{job.title} — {job.location}</h3>
          <button onClick={() => viewApplicants(job._id)}>View Applicants</button>
          <button onClick={() => deleteJob(job._id)} className="btn-danger">Delete</button>

          {activeJobId === job._id && applicantsByJob[job._id] && (
            <ul className="applicant-list">
              {applicantsByJob[job._id].length === 0 && <li>No applicants yet.</li>}
              {applicantsByJob[job._id].map((app) => (
                <li key={app._id}>
                  <strong>{app.candidate.name}</strong> ({app.candidate.email}) — Status: {app.status}
                  <br />
                  <a href={`http://localhost:5000${app.resumeUrl}`} target="_blank" rel="noreferrer">View Resume</a>
                  <select value={app.status} onChange={(e) => updateStatus(app._id, e.target.value, job._id)}>
                    <option>Submitted</option>
                    <option>Reviewed</option>
                    <option>Accepted</option>
                    <option>Rejected</option>
                  </select>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
