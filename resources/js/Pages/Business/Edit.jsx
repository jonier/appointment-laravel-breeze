import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import { Head, Link, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function Edit({ business }) {
    const { data, setData, put, processing, errors } = useForm({
        ownerName: business.ownerName ?? "",
        businessName: business.businessName ?? "",
        businessEmail: business.businessEmail ?? "",
        businessPhone: business.businessPhone ?? "",
        formattedAddress: business.formattedAddress ?? "",
        street: business.street ?? "",
        city: business.city ?? "",
        province: business.province ?? "",
        country: business.country ?? "",
        postal_code: business.postal_code ?? "",
        lat: business.lat ?? "",
        lng: business.lng ?? "",
        availability: business.availability ?? [],
    });

    const [loadingAddress, setLoadingAddress] = useState(false);
    const [addressError, setAddressError] = useState("");

    const handleAddressSearch = async (e) => {
        e.preventDefault();
        setLoadingAddress(true);
        setAddressError("");

        try {
            const response = await fetch(route("geocode"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-Token": document.querySelector('meta[name="csrf-token"]')?.content,
                },
                body: JSON.stringify({ address: data.formattedAddress }),
            });

            const result = await response.json();

            if (!response.ok) {
                setAddressError(result.error || "Address not found");
                return;
            }

            // Llenar los campos con la información de Google
            setData((prev) => ({
                ...prev,
                formattedAddress: result.formattedAddress,
                street: result.route || "",
                city: result.city || "",
                province: result.province || "",
                country: result.country || "",
                postal_code: result.postalCode || "",
                lat: result.lat?.toString() || "",
                lng: result.lng?.toString() || "",
            }));
        } catch (error) {
            setAddressError("Error searching address");
            console.error(error);
        } finally {
            setLoadingAddress(false);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        put(route("businesses.update", business.id));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Edit Business</h2>}
        >
            <Head title="Edit Business" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <form onSubmit={submit} className="space-y-4 p-6">
                            <Field label="Owner Name" name="ownerName" data={data} setData={setData} errors={errors} />
                            <Field label="Business Name" name="businessName" data={data} setData={setData} errors={errors} />
                            <Field label="Business Email" name="businessEmail" type="email" data={data} setData={setData} errors={errors} />
                            <Field label="Business Phone" name="businessPhone" data={data} setData={setData} errors={errors} />

                            {/* Búsqueda de dirección */}
                            <div className="space-y-2">
                                <div className="flex gap-2">
                                    <div className="flex-1">
                                        <InputLabel htmlFor="formattedAddress" value="Formatted Address" />
                                        <TextInput
                                            id="formattedAddress"
                                            value={data.formattedAddress}
                                            onChange={(e) => {
                                                setData("formattedAddress", e.target.value);
                                                setAddressError("");
                                            }}
                                            className="mt-1 block w-full"
                                            placeholder="Search an address..."
                                        />
                                        <InputError message={errors.formattedAddress} className="mt-2" />
                                    </div>
                                    <div className="flex items-end">
                                        <button
                                            type="button"
                                            onClick={handleAddressSearch}
                                            disabled={loadingAddress || !data.formattedAddress}
                                            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-400"
                                        >
                                            {loadingAddress ? "Searching..." : "Search"}
                                        </button>
                                    </div>
                                </div>
                                {addressError && <p className="text-sm text-red-600">{addressError}</p>}
                            </div>

                            <Field label="Street" name="street" data={data} setData={setData} errors={errors} />
                            <Field label="City" name="city" data={data} setData={setData} errors={errors} />
                            <Field label="Province" name="province" data={data} setData={setData} errors={errors} />
                            <Field label="Country" name="country" data={data} setData={setData} errors={errors} />
                            <Field label="Postal Code" name="postal_code" data={data} setData={setData} errors={errors} />
                            <Field label="Latitude" name="lat" data={data} setData={setData} errors={errors} />
                            <Field label="Longitude" name="lng" data={data} setData={setData} errors={errors} />

                            <div className="flex items-center gap-3">
                                <PrimaryButton disabled={processing}>Update</PrimaryButton>
                                <Link href={route("businesses.show", business.id)} className="text-gray-600 hover:underline">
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