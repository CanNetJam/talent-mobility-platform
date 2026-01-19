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
                        <div className="mt-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {jobs.map(job => (
                                <div key={job.id} className="border border-gray-200 p-4 rounded shadow hover:bg-gray-50 flex flex-col justify-between gap-4">
                                    <div className="grid gap-1">
                                        <h2 className="font-bold">{job.title}</h2>
                                        <span className="font-bold text-emerald-400">{job.company}</span>
                                        <p className="text-sm text-gray-500">{job.description}</p>
                                        <p className="text-sm font-semibold text-gray-500">
                                            Skills: {job.skills.join(", ")} | Score: {job.score}
                                        </p>
                                    </div>

                                    <Button
                                        onClick={() => proccessApplication(profile, job.id)}
                                        variant="contained"
                                        color="primary"
                                        size="small"
                                        className="h-min"
                                        disabled={appliedJobs?.includes(job.id)}
                                    >
                                        {appliedJobs?.includes(job.id) ? "Applied" : "Apply"}
                                    </Button>
                                </div>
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
