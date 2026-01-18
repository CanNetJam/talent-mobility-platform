import Dashboard from "@/app/components/Dashboard";
import jobsData from "@/app/data/example_jobs.json";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-black">
      <Dashboard initialJobs={jobsData}/>
    </main>
  );
}
