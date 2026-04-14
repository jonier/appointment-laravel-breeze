import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";

export default function Show({ business }) {
    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Business Detail</h2>}
        >
            <Head title="Business Detail" />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="space-y-3 p-6">
                            <p><span className="font-semibold">Owner:</span> {business.ownerName}</p>
                            <p><span className="font-semibold">Business:</span> {business.businessName}</p>
                            <p><span className="font-semibold">Email:</span> {business.businessEmail}</p>
                            <p><span className="font-semibold">Phone:</span> {business.businessPhone}</p>
                            <p><span className="font-semibold">Address:</span> {business.formattedAddress}</p>

                            <div className="flex gap-3 pt-4">
                                <Link href={route("businesses.edit", business.id)} className="text-amber-600 hover:underline">
                                    Edit
                                </Link>
                                <Link href={route("businesses.appointments.index", business.id)} className="text-indigo-600 hover:underline">
                                    View Appointments
                                </Link>
                                <Link href={route("businesses.index")} className="text-gray-600 hover:underline">
                                    Back
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}