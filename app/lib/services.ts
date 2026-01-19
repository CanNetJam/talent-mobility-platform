import { Job } from "./types";

/**
 * Fetch jobs from a local mock source.
 * In production, this can be swapped with a real API endpoint
 * without changing consumers.
 * This is not used in the current build, for demonstration purposes only.
 */
export async function fetchJobs(): Promise<Job[]> {
  try {
    const res = await fetch("/data/example_jobs.json");

    // Handle non-2xx HTTP responses explicitly
    if (!res.ok) {
      throw new Error(`Failed to fetch jobs (status: ${res.status})`);
    }

    const data = await res.json();

    // Defensive check: ensure expected data shape
    if (!Array.isArray(data)) {
      throw new Error("Invalid jobs data format");
    }

    return data;
  } catch (error) {
    /**
     * Log error for debugging / observability.
     * In a real app, this could be sent to Sentry, Datadog, etc.
     */
    console.error("fetchJobs error:", error);

    // Re-throw so the caller decides how to handle it
    throw error;
  }
}
