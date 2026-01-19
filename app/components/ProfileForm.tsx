"use client";
import { Profile } from "@/app/lib/types";
import SkillContainer from "./SkillContainer";
import { Button } from "@mui/material";
import useProfileInput from "../hooks/useProfileInput";
import { Dispatch, SetStateAction } from "react";

export default function ProfileForm({
    profile,
    onChange,
    setAppliedJobs
}: {
    profile: Profile;
    onChange: (profile: Profile) => void;
    setAppliedJobs:  Dispatch<SetStateAction<number[]>>;
}) {
    const {
        name,
        setName,
        skillsInput,
        setSkillsInput,
        experience,
        setExperience,
        handleSubmit,
        handleClear
    } = useProfileInput({ profile, onChange, setAppliedJobs});
    
    return (
        <form className="flex flex-col gap-2" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
            <fieldset className="flex gap-2 w-full flex-col sm:flex-row">
                <legend className="sr-only">Your Profile Information</legend>
                <div className="w-full">
                    <label htmlFor="name-input" className="block font-medium mb-1">Name:</label>
                    <input
                        id="name-input"
                        className="p-2 rounded-lg bg-gray-200 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="John Doe"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        aria-label="Your full name"
                    />
                </div>
                <div className="w-full">
                    <label htmlFor="experience-input" className="block font-medium mb-1">Years of Experience:</label>
                    <input
                        id="experience-input"
                        type="number"
                        className="p-2 rounded-lg bg-gray-200 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                        value={experience}
                        onChange={e => setExperience(Number(e.target.value))}
                        min="0"
                        aria-label="Your years of professional experience"
                    />
                </div>
            </fieldset>
            <SkillContainer
                skills={skillsInput}
                setSkills={setSkillsInput}
            />

            <div className="flex justify-end gap-2">
                <Button
                    onClick={handleClear}
                    variant="outlined"
                    color="primary"
                    size="small"
                    aria-label="Clear all profile information"
                >
                    Clear
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    size="small"
                    aria-label="Search for job matches based on your profile"
                >
                    Find Matches
                </Button>
            </div>
        </form>
    );
}
