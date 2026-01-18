export interface Job {
    id: number;
    title: string;
    company: string;
    skills: string[];
    minExperience: number;
    description: string;
    score?: number;
}

export interface Profile {
    name: string;
    skills: string[];
    experience: number;
}