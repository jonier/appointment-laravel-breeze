import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Edit({ business, appointment }) {
    const { data, setData, put, processing, errors } = useForm({
        date: appointment.date ?? "",
        time: appointment.time ?? "",
        customer: appointment.customer ?? "",
        service: appointment.service ?? "",
        notes: appointment.notes ?? "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("businesses.appointments.update", [business.id, appointment.id]));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Appointment</h2>}
        >
            <Head title="Edit Appointment" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-4 p-6">
                            <Field label="Date" name="date" type="date" data={data} setData={setData} errors={errors} />
                            <Field label="Time" name="time" type="time" data={data} setData={setData} errors={errors} />
                            <Field label="Customer" name="customer" data={data} setData={setData} errors={errors} />
                            <Field label="Service" name="service" data={data} setData={setData} errors={errors} />

                            <div>
                                <InputLabel htmlFor="notes" value="Notes" />
                                <textarea
                                    id="notes"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                                    value={data.notes}
                                    onChange={(e) => setData("notes", e.target.value)}
                                />
                                <InputError message={errors.notes} className="mt-2" />
                            </div>

                            <div className="flex items-center gap-3">
                                <PrimaryButton disabled={processing}>Update</PrimaryButton>
                                <Link
                                    href={route("businesses.appointments.index", business.id)}
                                    className="text-gray-600 hover:underline"
                                >
                                    Cancel
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function Field({ label, name, data, setData, errors, type = "text" }) {
    return (
        <div>
            <InputLabel htmlFor={name} value={label} />
            <TextInput
                id={name}
                type={type}
                value={data[name]}
                className="mt-1 block w-full"
                onChange={(e) => setData(name, e.target.value)}
            />
            <InputError message={errors[name]} className="mt-2" />
        </div>
    );
}