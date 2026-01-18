"use client";
import { useState } from "react";
import { Job, Profile } from "@/app/lib/types";
import { filterAndRankJobs } from "@/app/lib/matcher";

/**
 * Hook to match jobs against user profile.
 * Ranks jobs by skill/experience match and returns results with loading state.
 */
export function useJobMatcher(initialJobs: Job[]) {
  const [jobs, setJobs] = useState<Job[]>(initialJobs); // Filtered/ranked jobs
  const [profile, setProfile] = useState<Profile>({
    name: "",
    skills: [],
    experience: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Update jobs when profile changes
  const handleProfileChange = (newProfile: Profile) => {
    setIsLoading(true)
    setProfile(newProfile);

    // If no skills entered, show all original jobs
    if (newProfile.skills.length === 0) {
      setJobs(initialJobs);
      setTimeout(() => {
        setIsLoading(false)
      }, 500)

      return;
    }

    // Filter and rank jobs by match score
    const rankedJobs = filterAndRankJobs(newProfile, initialJobs);
    setJobs(rankedJobs);
    setTimeout(() => {
      setIsLoading(false)
    }, 500)
  };

  return { jobs, profile, handleProfileChange, isLoading };
}
