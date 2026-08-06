const Loading = () => {
    return (
        <div className="grid gap-6 md:grid-cols-4">

            {Array.from({ length: 8 }).map((_, index) => (

                <div
                    key={index}
                    className="animate-pulse rounded-2xl border p-5"
                >
                    <div className="h-56 rounded-xl bg-gray-200"></div>

                    <div className="mt-5 h-6 rounded bg-gray-200"></div>

                    <div className="mt-3 h-4 rounded bg-gray-200"></div>

                </div>

            ))}

        </div>
    );
};

export default Loading;