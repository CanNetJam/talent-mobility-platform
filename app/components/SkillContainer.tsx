import { Dispatch, SetStateAction, useState } from "react";

export default function SkillContainer({
    skills,
    setSkills,
}: {
    skills: string[];
    setSkills: Dispatch<SetStateAction<string[]>> 
}) {
    const [skill, setSkill] = useState<string>("");
    
    const handleRemoveSkill = (index: number) => {
        setSkills(prev => prev.filter((_, i) => i !== index));
    };

    const handleAddSkill = () => {
        if (skill.trim() === "") {
            alert("Please input a valid skill.");
            return;
        }
        setSkills(prev => prev.concat(skill))
        setSkill("")
    };

    return (
        <fieldset className="border-2 border-gray-200 p-1 rounded-lg flex gap-2 flex-wrap" role="group" aria-label="Skills input area">
            <legend className="sr-only">Add or manage your professional skills</legend>
            {skills?.map((skillName, index) => (
                <div key={index} className="skill-badge bg-gray-200 py-1 px-2 rounded-lg flex items-center gap-2 group" role="listitem">
                    <span>{skillName}</span>
                    <button 
                        onClick={() => handleRemoveSkill(index)}
                        className="text-gray-600 hover:text-red-600 focus:outline-none focus:ring-1 focus:ring-gray-400 rounded px-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label={`Remove ${skillName} skill`}
                        title={`Remove ${skillName}`}
                        type="button"
                    >
                        ×
                    </button>
                </div>
            ))}
            <div className="flex items-center gap-2">
                <label htmlFor="skill-input" className="sr-only">Add a new skill</label>
                <input
                    id="skill-input"
                    type="text"
                    placeholder="Type here..."
                    className="p-1 w-28 sm:w-32 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                    onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSkill();
                        }
                    }}
                    aria-label="Enter skill name"
                />
                <button
                    onClick={handleAddSkill}
                    className="bg-blue-500 hover:bg-blue-600 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                    aria-label="Add skill"
                    title="Add skill"
                    type="button"
                >
                    <svg className="h-6 w-6 fill-current text-white cursor-pointer p-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" aria-hidden="true"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" /></svg>
                </button>
            </div>
        </fieldset>
    );
}