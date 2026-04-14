import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";

export default function Index({ businesses }) {
    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Businesses</h2>}
        >
            <Head title="Businesses" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4">
                        <Link
                            href={route("businesses.create")}
                            className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                        >
                            New Business
                        </Link>
                    </div>

                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            {businesses.data.length === 0 ? (
                                <p className="text-gray-600">No businesses yet.</p>
                            ) : (
                                <ul className="space-y-3">
                                    {businesses.data.map((business) => (
                                        <li key={business.id} className="flex items-center justify-between border-b pb-2">
                                            <div>
                                                <p className="font-medium">{business.businessName}</p>
                                                <p className="text-sm text-gray-500">{business.businessEmail}</p>
                                            </div>
                                            <div className="space-x-3">
                                                <Link
                                                    href={route("businesses.show", business.id)}
                                                    className="text-indigo-600 hover:underline"
                                                >
                                                    View
                                                </Link>
                                                <Link
                                                    href={route("businesses.edit", business.id)}
                                                    className="text-amber-600 hover:underline"
                                                >
                                                    Edit
                                                </Link>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}