import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Loading = () => {
  return (
    <SkeletonTheme baseColor="#e5e7eb" highlightColor="#f9fafb">
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10">
          <Skeleton height={40} width={240} borderRadius={8} />
          <div className="mt-3">
            <Skeleton height={20} width={320} borderRadius={4} />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              {/* Image */}
              <div className="h-64">
                <Skeleton height="100%" borderRadius={0} />
              </div>

              <div className="space-y-4 p-6">
                <Skeleton height={24} width="75%" borderRadius={4} />

                <Skeleton height={16} width="33%" borderRadius={4} />

                <div className="grid grid-cols-2 gap-3">
                  <Skeleton height={80} borderRadius={12} />

                  <Skeleton height={80} borderRadius={12} />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <Skeleton height={32} width={80} borderRadius={9999} />

                  <Skeleton height={40} width={128} borderRadius={12} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </SkeletonTheme>
  );
};

export default Loading;