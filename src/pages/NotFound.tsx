import { Link } from "react-router-dom";
import EditorialHeader from "@/components/layout/EditorialHeader";
import EditorialFooter from "@/components/layout/EditorialFooter";

const NotFound = () => {
    return (
        <div className="editorial min-h-screen flex flex-col">
            <EditorialHeader />
            <main className="flex-1">
                <section className="bg-white dark:bg-[#0c0c0e]">
                    <div className="mx-auto max-w-[1320px] px-5 md:px-10 pt-24 md:pt-32 pb-24 md:pb-32 text-center">
                        <p className="editorial-label text-neutral-400 dark:text-neutral-500 mb-6">Error 404</p>
                        <h1 className="editorial-serif italic text-[clamp(2.6rem,6vw,5rem)] leading-[1.05] text-neutral-950 dark:text-white">
                            This page went <span className="text-violet-700 dark:text-violet-400">missing</span>.
                        </h1>
                        <p className="mt-7 text-lg leading-relaxed text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto">
                            The page you're looking for doesn't exist or may have moved.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
                            <Link
                                to="/"
                                className="inline-flex items-center gap-3 px-7 py-4 text-sm font-semibold bg-orange-500 text-white hover:bg-neutral-950 dark:hover:bg-white dark:hover:text-neutral-950 transition-colors"
                            >
                                Back to home →
                            </Link>
                            <Link
                                to="/docs"
                                className="inline-flex items-center gap-3 px-7 py-4 text-sm font-semibold border border-neutral-300 dark:border-neutral-700 text-neutral-950 dark:text-white hover:border-neutral-950 dark:hover:border-white transition-colors"
                            >
                                Read the docs
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <EditorialFooter />
        </div>
    );
};

export default NotFound;
