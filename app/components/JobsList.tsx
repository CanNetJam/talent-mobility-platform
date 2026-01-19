"use client";
import { Job, Profile } from "@/app/lib/types";
import { Button } from "@mui/material";
import EmptyJobsList from "./EmptyJobsList";
import JobsListSkeleton from "./JobsListSkeleton";

export default function JobsList({
    profile,
    jobs,
    isLoading,
    appliedJobs,
    proccessApplication
}: {
    profile: Profile;
    jobs: Job[];
    isLoading: boolean;
    appliedJobs: number[];
    proccessApplication: (profile: Profile, jobId: number) => void;
}) {
    return (
        <>
            {isLoading ? (
                <JobsListSkeleton />
            ) :
                <>
                    {jobs.length > 0 ?
                        <div className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" role="list" aria-label="Available job listings">
                            {jobs.map((job) => (
                                <article 
                                    key={job.id} 
                                    className="border border-gray-200 p-4 rounded shadow hover:bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500 flex flex-col justify-between gap-4 transition-colors" 
                                    role="listitem"
                                    aria-label={`${job.title} position at ${job.company}, match score ${job.score}`}
                                >
                                    <div className="grid gap-1">
                                        <h2 className="font-bold text-lg">{job.title}</h2>
                                        <span className="font-bold text-emerald-400">{job.company}</span>
                                        <p className="text-sm text-gray-500">{job.description}</p>
                                        <dl className="text-sm font-semibold text-gray-500">
                                            <dt className="sr-only">Required Skills</dt>
                                            <dd className="mb-1">Skills: {job.skills.join(", ")}</dd>
                                            <dt className="sr-only">Match Score</dt>
                                            <dd>Score: {job.score}</dd>
                                        </dl>
                                    </div>

                                    <Button
                                        onClick={() => proccessApplication(profile, job.id)}
                                        variant="contained"
                                        color="primary"
                                        size="small"
                                        className="h-min"
                                        disabled={appliedJobs?.includes(job.id)}
                                        aria-label={appliedJobs?.includes(job.id) ? `Already applied to ${job.title} at ${job.company}` : `Apply for ${job.title} position at ${job.company}`}
                                    >
                                        {appliedJobs?.includes(job.id) ? "Applied" : "Apply"}
                                    </Button>
                                </article>
                            ))}
                        </div>
                        :
                        <EmptyJobsList />
                    }
                </>
            }
        </>
    );
}
