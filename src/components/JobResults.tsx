import React from 'react';
import JobCard, { Job } from './JobCard';

interface JobResultsProps {
  jobs: Job[];
}

const JobResults: React.FC<JobResultsProps> = ({ jobs }) => {
  if (jobs.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        No jobs found. Try adjusting your search.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default JobResults;
