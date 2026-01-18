import { Job, Profile } from "./types";

/**
 * Calculates match score between a user profile and a job.
 * Scoring: +3 per matched skill, +2 if experience meets requirement
 */
export function scoreJob(profile: Profile, job: Job): number {
    // Convert user skills to lowercase for case-insensitive comparison
    const profileSkillsLower = profile.skills.map(skill => skill.toLocaleLowerCase());
    const matchedSkills = job.skills.filter(skill =>
        profileSkillsLower.includes(skill.toLocaleLowerCase())
    );

    // Calculate score: 3 points per skill match
    let score = matchedSkills.length * 3;
    // Add 2 points if experience meets minimum requirement
    if (profile.experience >= job.minExperience) score += 2;
    // Return 0 if score only matches experience criteria (no match)
    return score > 2 ? score : 0;
}

/**
 * Filters and ranks jobs by match score (best matches first).
 */
export function filterAndRankJobs(profile: Profile, jobs: Job[]): Job[] {
    return jobs
        .map(job => ({ ...job, score: scoreJob(profile, job) })) // Score each job
        .filter(job => job.score! > 0) // Keep only jobs with score > 0
        .sort((a, b) => b.score! - a.score!); // Sort by score (descending)
}
