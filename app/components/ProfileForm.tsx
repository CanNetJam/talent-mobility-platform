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
        <div className="flex flex-col gap-2">
            <div className="flex gap-2 w-full">
                <div className="w-full">
                    <label className="w-32 font-medium self-center">Name:</label>
                    <input
                        className="p-2 rounded-lg bg-gray-200 w-full"
                        placeholder="John Doe"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>
                <div className="w-full">
                    <label className="w-32 font-medium self-center">Years of Experience:</label>
                    <input
                        type="number"
                        className="p-2 rounded-lg bg-gray-200 w-full"
                        placeholder=""
                        value={experience}
                        onChange={e => setExperience(Number(e.target.value))}
                    />
                </div>
            </div>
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
                >
                    Clear
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="primary"
                    size="small"
                >
                    Find Matches
                </Button>
            </div>
        </div>
    );
}
