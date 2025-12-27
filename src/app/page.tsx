"use client";

import React, { useState, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import JobResults from '@/components/JobResults';
import { Job } from '@/components/JobCard';
import mockJobs from '@/data/mockJobs.json';

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    // Load mock data initially
    setJobs(mockJobs);
    setFilteredJobs(mockJobs);
  }, []);

  const handleSearch = (query: string, location: string) => {
    setIsSearching(true);
    const lowerQuery = query.toLowerCase();
    const lowerLocation = location.toLowerCase();

    const results = jobs.filter(job => {
      const matchesQuery = !query ||
        job.title.toLowerCase().includes(lowerQuery) ||
        job.company.toLowerCase().includes(lowerQuery);

      const matchesLocation = !location ||
        job.location.toLowerCase().includes(lowerLocation);

      return matchesQuery && matchesLocation;
    });

    setFilteredJobs(results);
    setIsSearching(false);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header / Hero Section */}
      <header className="bg-white border-b border-gray-200 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Job Aggregator Portal
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Find your dream job from multiple sources in one place.
          </p>
          <SearchBar onSearch={handleSearch} />
        </div>
      </header>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            {isSearching ? 'Searching...' : 'Latest Job Postings'}
          </h2>
          <span className="text-gray-500">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'} found
          </span>
        </div>

        <JobResults jobs={filteredJobs} />
      </section>
    </main>
  );
}
