import { useEffect, useState } from "react";
import JobListing from "./JobListing";
import { ClipLoader } from "react-spinners";
import Spineer from "./Spineer";

const JobListings = ({ isHome = false }) => {
  const [jobList, setJobList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await fetch("/api/jobs");
        const jobs = await response.json();
        const jobListings = isHome ? jobs.slice(0, 3) : jobs;
        setJobList(jobListings);
      } catch (error) {
        console.log("Error in fetching data", error);
      } finally {
        setLoading(false);
      }
    };
    getJobs();
  }, []);

  return (
    <>
      <section className="bg-blue-50 px-4 py-10">
        <div className="container-xl lg:container m-auto">
          <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
            {isHome ? "Browse Jobs" : "Recent Listings"}
          </h2>
          {loading ? (
            <Spineer loading={loading} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {jobList.map((job) => (
                <JobListing key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default JobListings;
