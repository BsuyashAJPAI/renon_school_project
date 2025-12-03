"use client";
import { useEffect, useState } from "react";

export default function ShowSchools() {
    const [schools, setSchools] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [city, setCity] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchData = async () => {
        setLoading(true);
        setError("");

        try {
            const res = await fetch(`/api/schools?page=${page}&search=${search}&city=${city}`);
            const data = await res.json();

            if (data.error) {
                setError(data.error);
                setSchools([]);
                setTotalPages(1);
            } else {
                setSchools(data.schools || []);
                setTotalPages(data.totalPages || 1);
            }
        } catch (err) {
            setError(err.message);
            setSchools([]);
            setTotalPages(1);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [page, search, city]);

    return (
        <div className="p-4 max-w-6xl mx-auto">
            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <input
                    placeholder="Search school name..."
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-2 rounded w-full"
                />

                <select
                    onChange={(e) => setCity(e.target.value)}
                    className="border p-2 rounded w-full sm:w-40 text-gray-500"
                >
                    <option value="">All Cities</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Chennai">Chennai</option>
                </select>
            </div>

            {/* Error message */}
            {error && (
                <p className="text-red-600 mb-4 font-semibold">Error: {error}</p>
            )}

            {/* School Grid */}
            {loading ? (
                <p className="text-center p-4 ">Loading...</p>
            ) : schools.length === 0 ? (
                <p className="text-center p-4 ">No schools found.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {schools.map((s) => (
                        <div
                            key={s.id}
                            className="shadow-lg p-3 rounded-lg bg-white border hover:shadow-2xl transition"
                        >
                            <img
                                src={`/schoolImages/${s.image}`}
                                className="w-full h-40 object-cover rounded"
                                alt={s.name}
                            />

                            <h2 className="text-xl font-semibold mt-2 text-gray-900">{s.name}</h2>
                            <p className="text-gray-600">{s.address}</p>
                            <p className="text-gray-600">{s.city}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination */}
            <div className="flex justify-center gap-3 mt-6">
                <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    className="px-4 py-2 border rounded disabled:opacity-50"
                >
                    Prev
                </button>

                <span className="px-4 py-2">
                    Page {page} / {totalPages}
                </span>

                <button
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                    className="px-4 py-2 border rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
