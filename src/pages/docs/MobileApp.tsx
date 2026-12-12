import { motion } from "framer-motion";
import { Smartphone, Download, Share2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/store-links";
import DocsLayout from "./DocsLayout";

function SectionTitle({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
    return (
        <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-violet-500/15 ring-1 ring-indigo-500/20 dark:from-indigo-500/25 dark:to-violet-500/25">
                <Icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl">{children}</h2>
        </div>
    );
}

function Prose({ children }: { children: React.ReactNode }) {
    return (
        <div className="space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 [&_strong]:font-semibold [&_strong]:text-slate-800 dark:[&_strong]:text-slate-100">
            {children}
        </div>
    );
}

function Steps({ steps }: { steps: React.ReactNode[] }) {
    return (
        <ol className="mt-6 space-y-4">
            {steps.map((detail, i) => (
                <li key={i} className="flex gap-3">
                    <span className="shrink-0 text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                        {i + 1}.
                    </span>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 [&_strong]:font-semibold [&_strong]:text-slate-900 dark:[&_strong]:text-slate-100">
                        {detail}
                    </p>
                </li>
            ))}
        </ol>
    );
}

const storeLink =
    "font-medium text-indigo-600 underline-offset-4 hover:underline dark:text-indigo-400";

export default function MobileApp() {
    return (
        <DocsLayout>
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
            >
                <SectionTitle icon={Smartphone}>Mobile app</SectionTitle>
                <Prose>
                    <p>
                        Capsule Hub is available on <strong>iPhone</strong> and <strong>Android</strong>. Capture a
                        chat from any AI app on your phone with the native share sheet, then drop that context into a
                        browser or another app whenever you need it.
                    </p>
                    <p>
                        Save chats, links and documents. Keep older versions as your plan changes. Create a team and
                        share capsules with the people you work with. Search everything you have ever saved, all in one
                        place.
                    </p>
                    <p>
                        Get it on the{" "}
                        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={storeLink}>
                            App Store
                        </a>{" "}
                        or{" "}
                        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={storeLink}>
                            Google Play
                        </a>
                        .
                    </p>
                </Prose>

                <div className="mt-10">
                    <SectionTitle icon={Download}>Capture a chat on your phone</SectionTitle>
                    <Steps
                        steps={[
                            <>Download the app from the <strong>Play Store</strong> or <strong>App Store</strong>.</>,
                            <>Open any AI app on your phone and find the chat you want to keep.</>,
                            <>Tap <strong>Share</strong> to open the share sheet, then choose <strong>Capsule Hub</strong>.</>,
                            <>Pick a workspace or team, give it a name, and save it.</>,
                        ]}
                    />
                    <Card className="mt-8 border-indigo-500/25 bg-indigo-500/[0.06] dark:bg-indigo-500/10">
                        <CardContent className="pt-6">
                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">That's all.</p>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                Capsule Hub reads the whole chat, so you don't have to scroll through 50 messages later
                                to remember what you decided.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-10">
                    <SectionTitle icon={Share2}>Drop a capsule back out</SectionTitle>
                    <Steps
                        steps={[
                            <>
                                In the app, open the <strong>Capsules</strong> section from the bottom tab and tap the
                                capsule you created.
                            </>,
                            <>
                                Tap <strong>Drop Capsule</strong>, then <strong>Drop in Browser</strong> or any other
                                app. You can also copy all the context.
                            </>,
                        ]}
                    />
                </div>
            </motion.div>
        </DocsLayout>
    );
}
