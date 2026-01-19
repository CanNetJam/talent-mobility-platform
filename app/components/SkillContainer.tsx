import { Dispatch, SetStateAction, useState } from "react";

export default function SkillContainer({
    skills,
    setSkills,
}: {
    skills: string[];
    setSkills: Dispatch<SetStateAction<string[]>> 
}) {
    const [skill, setSkill] = useState<string>("");

    return (
        <div className="border-2 border-gray-200 p-1 rounded-lg flex gap-2 flex-wrap">
            {skills?.map((skill, index) => (
                <span key={index} className="skill-badge bg-gray-200 py-1 px-4 rounded-lg">
                    {skill}
                </span>
            ))}
            <div className="flex items-center gap-2">
                <input
                    type="text"
                    placeholder="Type here..."
                    className="p-1 w-28 sm:w-32"
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                />
                <button
                    onClick={() => {
                        if (skill.trim() === "") {
                            alert("Please input a valid skill.");
                            return;
                        }

                        setSkills(prev => prev.concat(skill))
                        setSkill("")
                    }}
                    className="bg-blue-500 rounded-full"
                >
                    <svg className="h-6 w-6 fill-current text-white cursor-pointer" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" ><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" /></svg>
                </button>
            </div>
        </div>
    );
}