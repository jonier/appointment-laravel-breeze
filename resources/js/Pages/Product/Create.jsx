import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        description: "",
        price: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("products.store"));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Create Product</h2>}
        >
            <Head title="Create Product" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-4 p-6">
                            <Field label="Name" name="name" data={data} setData={setData} errors={errors} />
                            <Field label="Description" name="description" data={data} setData={setData} errors={errors} />
                            <Field label="Price" name="price" type="number" data={data} setData={setData} errors={errors} />

                            <div className="flex items-center gap-3">
                                <PrimaryButton disabled={processing}>Save</PrimaryButton>
                                <Link href={route("products.index")} className="text-gray-600 hover:underline">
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