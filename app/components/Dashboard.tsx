"use client";
import { useJobMatcher } from "@/app/hooks/useJobMatcher";
import ProfileForm from "./ProfileForm";
import JobsList from "./JobsList";
import { Button } from "@mui/material";
import { useState } from "react";
import AppliedJobsDrawer from "./AppliedJobsDrawer";
import useJobsApplied from "../hooks/useJobsApplied";
import { Job } from "../lib/types";

export default function Dashboard({
  initialJobs
}: {
  initialJobs: Job[];
}) {
  const [openDrawer, setOpenDrawer] = useState(false)
  const {
    jobs,
    profile,
    handleProfileChange,
    isLoading
  } = useJobMatcher(initialJobs);
  const {
    appliedJobs,
    setAppliedJobs,
    proccessApplication
  } = useJobsApplied();

  return (
    <>
      <AppliedJobsDrawer
        openDrawer={openDrawer}
        setOpenDrawer={setOpenDrawer}
        userProfile={profile}
        appliedJobs={jobs.filter(job => appliedJobs.includes(job.id))}
      />

      <div className="p-4 container mx-auto max-w-7xl flex flex-col gap-4 sm:gap-8 bg-white min-h-screen">
        <div className="w-full flex justify-between items-start">
          <h1 className="text-2xl sm:text-3xl font-bold sm:mb-4">Waywork.ai</h1>
          <div className="relative whitespace-nowrap">
            {appliedJobs.length > 0 && (
              <div className="position absolute -top-1 -right-1 bg-red-500 rounded-full h-4 w-4 text-xs text-center text-white font-semibold" aria-label={`${appliedJobs.length} applications pending`} role="status">{appliedJobs.length}</div>
            )}
            <Button size="small" onClick={() => setOpenDrawer(!openDrawer)} aria-label={`My Applications${appliedJobs.length > 0 ? ` (${appliedJobs.length} new)` : ''}`}>My Applications</Button>
          </div>
        </div>

        <ProfileForm
          profile={profile}
          onChange={handleProfileChange}
          setAppliedJobs={setAppliedJobs}
        />

        <JobsList
          profile={profile}
          jobs={jobs}
          isLoading={isLoading}
          appliedJobs={appliedJobs}
          proccessApplication={proccessApplication}
        />
      </div>
    </>
  );
}
