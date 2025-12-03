"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function AddSchool() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        setLoading(true);

        const formData = new FormData();
        Object.keys(data).forEach((key) => {
            if (key === "image") {
                formData.append(key, data.image[0]);
            } else {
                formData.append(key, data[key]);
            }
        });

        const res = await fetch("/api/schools", {
            method: "POST",
            body: formData,
        });

        const result = await res.json();

        setLoading(false);

        if (result.success) {
            alert("School Added Successfully!");
        } else {
            alert("Error: " + result.error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-900 to-indigo-900 p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Add New School</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                    <div>
                        <input {...register("name", { required: true })}
                            placeholder="School Name"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500  placeholder-gray-400 text-gray-900" />
                        {errors.name && <p className="text-red-500 text-sm mt-1">School Name is required</p>}
                    </div>

                    <div>
                        <textarea {...register("address", { required: true })}
                            placeholder="Address"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 text-gray-900" />
                        {errors.address && <p className="text-red-500 text-sm mt-1">Address is required</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <input {...register("city", { required: true })}
                                placeholder="City"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 text-gray-900" />
                            {errors.city && <p className="text-red-500 text-sm mt-1">City is required</p>}
                        </div>
                        <div>
                            <input {...register("state", { required: true })}
                                placeholder="State"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 text-gray-900" />
                            {errors.state && <p className="text-red-500 text-sm mt-1">State is required</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <input {...register("contact", { required: true })}
                                placeholder="Contact Number"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 text-gray-900" />
                            {errors.contact && <p className="text-red-500 text-sm mt-1">Contact Number is required</p>}
                        </div>
                        <div>
                            <input {...register("email_id", {
                                required: true,
                                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            })}
                                placeholder="Email"
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 text-gray-900" />
                            {errors.email_id && <p className="text-red-500 text-sm mt-1">Valid Email is required</p>}
                        </div>
                    </div>

                    <div>
                        <input {...register("image", { required: true })}
                            type="file"
                            accept="image/*"
                            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 text-gray-900" />
                        {errors.image && <p className="text-red-500 text-sm mt-1">Image is required</p>}
                    </div>

                    <button disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200">
                        {loading ? "Saving..." : "Add School"}
                    </button>

                </form>
            </div>
        </div>
    );
}
