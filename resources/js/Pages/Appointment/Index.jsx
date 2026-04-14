import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";

export default function Index({ business, appointments }) {
    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Appointments</h2>}
        >
            <Head title="Appointments" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-4 flex gap-3">
                        <Link
                            href={route("businesses.appointments.create", business.id)}
                            className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                        >
                            New Appointment
                        </Link>
                        <Link
                            href={route("businesses.show", business.id)}
                            className="rounded border px-4 py-2 text-gray-700 hover:bg-gray-50"
                        >
                            Back to Business
                        </Link>
                    </div>

                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            {appointments.data.length === 0 ? (
                                <p className="text-gray-600">No appointments yet.</p>
                            ) : (
                                <ul className="space-y-3">
                                    {appointments.data.map((appointment) => (
                                        <li key={appointment.id} className="flex items-center justify-between border-b pb-2">
                                            <div>
                                                <p className="font-medium">
                                                    {appointment.date} - {appointment.time}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {appointment.customer} ({appointment.service})
                                                </p>
                                            </div>
                                            <div className="space-x-3">
                                                <Link
                                                    href={route("businesses.appointments.show", [business.id, appointment.id])}
                                                    className="text-indigo-600 hover:underline"
                                                >
                                                    View
                                                </Link>
                                                <Link
                                                    href={route("businesses.appointments.edit", [business.id, appointment.id])}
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