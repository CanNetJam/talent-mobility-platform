import { useState } from "react";

export default function useJobsApplied() {
    const [appliedJobs, setAppliedJobs] = useState<number[]>([]);
    
    return {
        appliedJobs,
        setAppliedJobs
    }
}