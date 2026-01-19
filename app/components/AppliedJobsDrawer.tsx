import { Box, Divider, Drawer, List } from "@mui/material";
import { Job, Profile } from "../lib/types";

export default function AppliedJobsDrawer({
    openDrawer,
    setOpenDrawer,
    userProfile,
    appliedJobs
}: {
    openDrawer: boolean;
    setOpenDrawer: (open: boolean) => void;
    userProfile: Profile;
    appliedJobs: Job[];
}) {
    return (
        <Drawer
            open={openDrawer}
            onClose={() => setOpenDrawer(!openDrawer)}
            anchor="right"
            aria-label="Applied jobs drawer"
        >
            <List className="w-96" role="main" aria-label="Applications list">
                <div className="px-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold py-2">My Applications</h2>
                        <button
                            onClick={() => setOpenDrawer(!openDrawer)}
                            className="h-8 w-8 bg-gray-100 rounded-full p-1 cursor-pointer hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                            aria-label="Close applications drawer"
                            title="Close drawer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" aria-hidden="true"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" /></svg>
                        </button>
                    </div>

                    <Box className="py-1 capitalize" role="doc-subtitle"><strong>Name:</strong> {userProfile.name !== "" ? userProfile.name : "Not provided"}</Box>
                    <Box className="py-1" role="doc-subtitle"><strong>Experience:</strong> {userProfile.experience} years</Box>

                    <Divider />
                    <h2 className="text-2xl font-bold py-2">Applied Jobs</h2>
                    <div className="grid gap-2" role="list">
                        {appliedJobs.map((job) => {
                            return (
                                <Box key={job.id} className="p-2 bg-gray-100 rounded-lg" role="listitem" aria-label={`${job.title} at ${job.company}`}>
                                    <h3 className="font-bold">{job.title}</h3>
                                    <p className="text-emerald-400">{job.company}</p>
                                </Box>
                            )
                        })}
                    </div>
                </div>
            </List>
        </Drawer>
    )
}