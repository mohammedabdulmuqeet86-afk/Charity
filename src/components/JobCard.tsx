import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Building2, ExternalLink } from "lucide-react";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  datePosted: string;
  url: string;
}

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader>
        <CardTitle className="text-xl text-blue-800">{job.title}</CardTitle>
        <div className="flex items-center text-gray-600 mt-2">
          <Building2 className="h-4 w-4 mr-2" />
          <span className="font-medium">{job.company}</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2 text-sm text-gray-500">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-2" />
            {job.location}
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            Posted {job.datePosted}
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          onClick={() => window.open(job.url, '_blank')}
        >
          <ExternalLink className="h-4 w-4 mr-2" />
          Apply Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default JobCard;
