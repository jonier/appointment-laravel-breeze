import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";

export default function Show({ business, appointment }) {
    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Appointment Detail</h2>}
        >
            <Head title="Appointment Detail" />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="space-y-3 p-6">
                            <p><span className="font-semibold">Date:</span> {appointment.date}</p>
                            <p><span className="font-semibold">Time:</span> {appointment.time}</p>
                            <p><span className="font-semibold">Customer:</span> {appointment.customer}</p>
                            <p><span className="font-semibold">Service:</span> {appointment.service}</p>
                            <p><span className="font-semibold">Notes:</span> {appointment.notes || "-"}</p>

                            <div className="flex gap-3 pt-4">
                                <Link
                                    href={route("businesses.appointments.edit", [business.id, appointment.id])}
                                    className="text-amber-600 hover:underline"
                                >
                                    Edit
                                </Link>
                                <Link
                                    href={route("businesses.appointments.index", business.id)}
                                    className="text-gray-600 hover:underline"
                                >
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