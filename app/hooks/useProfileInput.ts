import { Dispatch, SetStateAction, useState } from "react";
import { Profile } from "../lib/types";

/**
 * Hook to manage user profile input (name, skills, experience).
 * Handles form submission and clearing of all profile data.
 */
export default function useProfileInput({
    profile,
    onChange,
    setAppliedJobs
}: {
    profile: Profile;
    onChange: (profile: Profile) => void;
    setAppliedJobs: Dispatch<SetStateAction<number[]>>;
}) {
    // State for form inputs
    const [name, setName] = useState(profile.name);
    const [skillsInput, setSkillsInput] = useState(profile.skills);
    const [experience, setExperience] = useState(profile.experience);

    // Submit profile changes to parent component
    const handleSubmit = () => {
        if (!name.trim()) {
            alert("Name cannot be empty.");
            return;
        }
        if (skillsInput.length === 0) {
            alert("Skills cannot be empty.");
            return;
        }

        const skills = skillsInput.map(s => s.trim());
        onChange({ name, skills, experience });
    };

    // Reset all form fields and applied jobs
    const handleClear = () => {
        setName("")
        setSkillsInput([])
        setExperience(0)
        onChange({ name: "", skills: [], experience: 0 });
        setAppliedJobs([])
    };

    return {
        name,
        setName,
        skillsInput,
        setSkillsInput,
        experience,
        setExperience,
        handleSubmit,
        handleClear
    }
}