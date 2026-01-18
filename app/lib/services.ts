import jobs from "@/app/data/example_jobs.json";

async function fetchJobs() {
    // We can fetch data from API here for full stack implementation
    return jobs || [];
}

export { fetchJobs };