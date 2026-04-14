import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from "@inertiajs/react";

export default function Show({ product }) {
    const handleDelete = () => {
        if (confirm("Are you sure you want to delete this product?")) {
            router.delete(route("products.destroy", product.id));
        }
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Product Detail</h2>}
        >
            <Head title="Product Detail" />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="space-y-3 p-6">
                            <p>
                                <span className="font-semibold">Name:</span> {product.name}
                            </p>
                            <p>
                                <span className="font-semibold">Description:</span> {product.description || "-"}
                            </p>
                            <p>
                                <span className="font-semibold">Price:</span> ${Number(product.price).toFixed(2)}
                            </p>

                            <div className="flex gap-3 pt-4">
                                <Link
                                    href={route("products.edit", product.id)}
                                    className="text-amber-600 hover:underline"
                                >
                                    Edit
                                </Link>
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    className="text-red-600 hover:underline"
                                >
                                    Delete
                                </button>
                                <Link
                                    href={route("products.index")}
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
