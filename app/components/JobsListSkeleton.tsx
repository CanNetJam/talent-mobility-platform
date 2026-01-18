import { Button, Skeleton } from "@mui/material";

export default function JobsListSkeleton() {
    return (
        <div className="h-full w-full grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {new Array(8).fill(1).map((_, index) => (
                <div key={index} className="border border-gray-200 p-4 rounded shadow hover:bg-gray-50 flex flex-col justify-between gap-4">
                    <div className="grid gap-2">
                        <Skeleton variant="rectangular" width={150} height={20} />
                        <Skeleton variant="rectangular" width={'100%'} height={20} />
                        <Skeleton variant="rectangular" width={'100%'} height={20} />
                        <Skeleton variant="rectangular" width={'100%'} height={20} />
                        <Skeleton variant="rectangular" width={'100%'} height={20} />
                    </div>

                    <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        className="h-min"
                        disabled={true}
                    >
                        Apply
                    </Button>
                </div>
            ))}
        </div>
    )
}