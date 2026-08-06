const Error = () => {
    return (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-12 text-center">

            <h2 className="text-2xl font-bold text-red-500">
                Failed to load characters
            </h2>

            <p className="mt-3 text-gray-600">
                Please refresh the page.
            </p>

        </div>
    );
};

export default Error;