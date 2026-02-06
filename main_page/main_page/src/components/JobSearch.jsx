// src/App.js
import React, { useState, useEffect, useCallback } from "react";
import "./JobSearch.css";
import remotiveLogo from "/joblogo.png";

// --- CONFIGURATION ---
const JSEARCH_API_KEY = "89b382883emshcc0b0cd30db5786p11bf3cjsnfd425adf5d8a";

const platforms = {
  jsearch: {
    name: "JSearch Aggregator",
    logoUrl: "https://rapidapi.com/favicon.ico",
    getHeaders: () => ({
      "x-rapidapi-host": "jsearch.p.rapidapi.com",
      "x-rapidapi-key": JSEARCH_API_KEY,
    }),
    // The query is constructed dynamically based on the input
    buildApiUrl: (what, where) =>
      `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(`${what} in ${where || "India"}`)}`,
    getJobsFromResult: (data) => data.data,
    normalizeFunction: (job) => ({
      id: job.job_id,
      title: job.job_title,
      company: job.employer_name,
      location:
        `${job.job_city || ""} ${job.job_state || ""}, ${job.job_country || ""}`.trim(),
      url: job.job_apply_link,
    }),
  },
  adzuna: {
    name: "Adzuna",
    logoUrl: "https://www.adzuna.com/favicon.ico",
    buildApiUrl: (what, where) =>
      `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=6e69ff78&app_key=fdbc7ad08011390576e3fbf79df49481&results_per_page=20&what=${what}&where=${where}`,
    getJobsFromResult: (data) => data.results,
    normalizeFunction: (job) => ({
      id: job.id,
      title: job.title,
      company: job.company.display_name,
      location: job.location.display_name,
      url: job.redirect_url,
    }),
  },
  theMuse: {
    name: "The Muse",
    logoUrl: "https://www.themuse.com/favicon.ico",
    buildApiUrl: (what, where) =>
      `https://www.themuse.com/api/public/jobs?page=1&location=${encodeURIComponent(where || "India")}`,
    getJobsFromResult: (data) => data.results,
    normalizeFunction: (job) => ({
      id: job.id,
      title: job.name,
      company: job.company.name,
      location: job.locations.map((loc) => loc.name).join(", "),
      url: job.refs.landing_page,
    }),
  },
  remotive: {
    name: "Remotive (Remote)",
    logoUrl: remotiveLogo,
    buildApiUrl: (what, where) =>
      `https://remotive.com/api/remote-jobs?search=${what}`,
    getJobsFromResult: (data) => data.jobs,
    normalizeFunction: (job) => ({
      id: job.id,
      title: job.title,
      company: job.company_name,
      location: `Remote (${job.candidate_required_location || "Worldwide"})`,
      url: job.url,
    }),
  },
};

function JobSearch() {
  const [whatQuery, setWhatQuery] = useState("");
  const [whereQuery, setWhereQuery] = useState("");
  // 1. NEW STATE FOR JOB TYPE
  const [jobType, setJobType] = useState("");
  const [jobs, setJobs] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");

  const fetchJobs = useCallback(async (what, where) => {
    if (!what.trim()) {
      setStatusMessage("Please enter what you're looking for.");
      return;
    }
    setStatusMessage(`Fetching jobs for "${what}"...`);
    setJobs([]);

    const fetchPromises = Object.values(platforms).map((platform) => {
      const headers = platform.getHeaders ? platform.getHeaders() : {};
      return fetch(platform.buildApiUrl(what, where), { headers })
        .then((response) => {
          if (!response.ok)
            throw new Error(`Failed to fetch from ${platform.name}`);
          return response.json();
        })
        .then((data) => {
          const jobsData = platform.getJobsFromResult(data) || [];
          return jobsData.map((job) => ({
            ...platform.normalizeFunction(job),
            platformName: platform.name,
            logoUrl: platform.logoUrl,
          }));
        })
        .catch((error) => {
          console.error(`Error with ${platform.name}:`, error);
          return [];
        });
    });

    const results = await Promise.all(fetchPromises);
    const allJobs = results.flat();

    if (allJobs.length === 0) {
      setStatusMessage("No jobs found. Try a different search!");
    } else {
      const shuffledJobs = allJobs.sort(() => 0.5 - Math.random());
      setJobs(shuffledJobs);
      setStatusMessage(`Showing ${shuffledJobs.length} combined results...`);
    }
  }, []);

  useEffect(() => {
    // Initial search
    fetchJobs("developer", "remote");
  }, [fetchJobs]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    // 2. LOGIC TO COMBINE SEARCH TERM WITH JOB TYPE
    // If a job type is selected, we append it to the search query (e.g., "Java Internship")
    // This is the most compatible way to filter across multiple different APIs
    const finalSearchTerm = jobType ? `${jobType} ${whatQuery}` : whatQuery;

    fetchJobs(finalSearchTerm, whereQuery);
  };

  return (
    <div className="container">
      <div className="search-bar">
        <form id="search-form" onSubmit={handleSearchSubmit}>
          {/* Input: WHAT */}
          <input
            type="text"
            id="what-input"
            placeholder="What? (e.g., Engineer)"
            value={whatQuery}
            onChange={(e) => setWhatQuery(e.target.value)}
          />

          {/* Input: WHERE */}
          <input
            type="text"
            id="where-input"
            placeholder="Where? (e.g., Bangalore)"
            value={whereQuery}
            onChange={(e) => setWhereQuery(e.target.value)}
          />

          {/* 3. NEW INPUT: JOB TYPE DROPDOWN */}
          <select
            className="job-type-select"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            style={{
              padding: "10px",
              marginRight: "10px",
              borderRadius: "4px",
              border: "1px solid #ddd",
            }}
          >
            <option value="">Select Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
            <option value="Freelance">Freelance</option>
            <option value="Remote">Remote</option>
          </select>

          <button type="submit">Search</button>
        </form>
      </div>

      <h1>Job Listings...</h1>
      <div id="status-message">{statusMessage}</div>

      <div id="jobsContainer">
        {jobs.map((job) => (
          <div className="job" key={job.id}>
            <div>
              <h3>{job.title}</h3>
              <p>
                <strong>Company:</strong> {job.company}
              </p>
              <p>
                <strong>Location:</strong> {job.location}
              </p>
            </div>
            <div className="job-footer">
              <a href={job.url} target="_blank" rel="noopener noreferrer">
                Apply Now
              </a>
              <div
                className="platform-logo"
                title={`Source: ${job.platformName}`}
              >
                <img src={job.logoUrl} alt={`${job.platformName} logo`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default JobSearch;
