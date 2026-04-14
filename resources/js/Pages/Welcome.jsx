import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, canLogin, canRegister, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="Appointment Hub" />

            <div className="min-h-screen bg-[radial-gradient(circle_at_10%_20%,#fff3e6_0%,#f7fbff_35%,#eef8f1_100%)] text-slate-900">
                <div className="mx-auto flex w-full max-w-7xl flex-col px-6 pb-16 pt-8 lg:px-10">
                    <header className="mb-12 flex items-center justify-between rounded-2xl border border-slate-200/70 bg-white/70 px-5 py-4 shadow-sm backdrop-blur">
                        <div className="flex items-center gap-3">
                            <div className="grid h-10 w-10 place-content-center rounded-xl bg-emerald-600 text-sm font-bold text-white">
                                AH
                            </div>
                            <div>
                                <p className="text-sm font-semibold tracking-wide text-slate-500">Appointment App</p>
                                <h1 className="text-lg font-extrabold leading-tight">Business Scheduler</h1>
                            </div>
                        </div>

                        <nav className="flex items-center gap-2">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    {canLogin && (
                                        <Link
                                            href={route('login')}
                                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
                                        >
                                            Log in
                                        </Link>
                                    )}

                                    {canRegister && (
                                        <Link
                                            href={route('register')}
                                            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
                                        >
                                            Register
                                        </Link>
                                    )}
                                </>
                            )}
                        </nav>
                    </header>

                    <main className="grid items-center gap-10 lg:grid-cols-2">
                        <section>
                            <p className="mb-4 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                                Laravel + React + Inertia
                            </p>
                            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
                                Manage businesses and appointments in one simple workspace.
                            </h2>
                            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                                Create businesses, organize bookings, and keep your schedule clean with ownership-based
                                security and fast workflows.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                {auth.user ? (
                                    <>
                                        <Link
                                            href={route('businesses.index')}
                                            className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
                                        >
                                            Go to Businesses
                                        </Link>
                                        <Link
                                            href={route('dashboard')}
                                            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
                                        >
                                            Open Dashboard
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        {canRegister && (
                                            <Link
                                                href={route('register')}
                                                className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
                                            >
                                                Start Free
                                            </Link>
                                        )}

                                        {canLogin && (
                                            <Link
                                                href={route('login')}
                                                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
                                            >
                                                I already have an account
                                            </Link>
                                        )}
                                    </>
                                )}
                            </div>
                        </section>

                        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
                            <h3 className="text-lg font-bold">Why this app stands out</h3>
                            <ul className="mt-5 space-y-4 text-sm text-slate-700">
                                <li className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                    <p className="font-semibold text-slate-900">Business Ownership Security</p>
                                    <p className="mt-1">Each user can only manage their own businesses and appointments.</p>
                                </li>
                                <li className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                    <p className="font-semibold text-slate-900">Smart Address Fill</p>
                                    <p className="mt-1">Address fields can be completed from Google geocoding in one click.</p>
                                </li>
                                <li className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                    <p className="font-semibold text-slate-900">Full CRUD Workflow</p>
                                    <p className="mt-1">From business creation to appointment updates, all flows are covered.</p>
                                </li>
                            </ul>

                            <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-600">
                                <span className="rounded-full bg-slate-100 px-3 py-1">Laravel {laravelVersion}</span>
                                <span className="rounded-full bg-slate-100 px-3 py-1">PHP {phpVersion}</span>
                                <span className="rounded-full bg-slate-100 px-3 py-1">Inertia + React</span>
                            </div>
                        </section>
                    </main>
                </div>
            </div>
        </>
    );
}
