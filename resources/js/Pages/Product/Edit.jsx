import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Edit({ product }) {
    const { data, setData, put, processing, errors } = useForm({
        name: product.name ?? "",
        description: product.description ?? "",
        price: product.price ?? "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("products.update", product.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Product</h2>}
        >
            <Head title="Edit Product" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-4 p-6">
                            <Field label="Name" name="name" data={data} setData={setData} errors={errors} />
                            <Field label="Description" name="description" data={data} setData={setData} errors={errors} />
                            <Field label="Price" name="price" type="number" step="0.01" min="0" data={data} setData={setData} errors={errors} />

                            <div className="flex items-center gap-3">
                                <PrimaryButton disabled={processing}>Update</PrimaryButton>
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

function Field({ label, name, data, setData, errors, type = "text", ...props }) {
    return (
        <div>
            <InputLabel htmlFor={name} value={label} />
            <TextInput
                id={name}
                type={type}
                value={data[name]}
                className="mt-1 block w-full"
                onChange={(e) => setData(name, e.target.value)}
                {...props}
            />
            <InputError message={errors[name]} className="mt-2" />
        </div>
    );
}
