import empty from "@/app/assets/empty-box.png";

export default function EmptyJobsList() {
    return (
        <div className='min-h-[50vh] h-max w-full flex flex-col justify-center items-center'>
            <div className='sm:h-56 sm:w-56 h-32 w-32 py-2 opacity-80'>
                <img className='h-full w-full object-contain' src={empty.src} />
            </div>
            <p className='text-gray-400 sm:text-sm text-xs max-w-80 text-center'>There are no jobs posting that match your skill(s).</p>
        </div>
    )
}