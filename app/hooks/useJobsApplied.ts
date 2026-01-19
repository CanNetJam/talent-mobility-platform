
import { useState } from "react";
import { Profile } from "../lib/types";

export default function useJobsApplied() {
    const [appliedJobs, setAppliedJobs] = useState<number[]>([]);
    
    const proccessApplication = (profile: Profile, jobId: number) => {
        if (profile.name==="") {
            alert("Please fill out the form first.");
            return
        }

        setAppliedJobs([...appliedJobs, jobId])
    }

    return {
        appliedJobs,
        setAppliedJobs,
        proccessApplication
    }
}