import {
    FolderPlus,
    ArrowLeft,
    Save,
    Tag,
} from "lucide-react";

import { Link } from "react-router-dom";
import AddCategoryHook from "../../hooks/admin/AddCategoryhook";

const AddCategory = () => {
    const {
        formData,
        handleChange,
        addCategory,
        loading,
        error,
        success,
    } = AddCategoryHook();

    return (
        <div className="min-h-screen bg-slate-50">

            {/* ========================================= */}
            {/* HEADER */}
            {/* ========================================= */}

            <header className="border-b border-slate-200 bg-white">

                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

                    <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                            <FolderPlus size={21} />
                        </div>

                        <div>
                            <h1 className="text-lg font-bold text-slate-800">
                                Add Category
                            </h1>

                            <p className="text-xs text-slate-400">
                                Inventory Management
                            </p>
                        </div>

                    </div>

                    <Link
                        to="/admin/categories"
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                        <ArrowLeft size={17} />
                        Back to Categories
                    </Link>

                </div>

            </header>


            {/* ========================================= */}
            {/* MAIN */}
            {/* ========================================= */}

            <main className="mx-auto max-w-7xl px-8 py-8">

                {/* PAGE TITLE */}

                <div className="mb-8">

                    <h2 className="text-2xl font-bold text-slate-800">
                        Create New Category
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Enter the category information below.
                    </p>

                </div>


                {/* ========================================= */}
                {/* ERROR MESSAGE */}
                {/* ========================================= */}

                {error && (
                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                        {error}
                    </div>
                )}


                {/* ========================================= */}
                {/* SUCCESS MESSAGE */}
                {/* ========================================= */}

                {success && (
                    <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-600">
                        {success}
                    </div>
                )}


                {/* ========================================= */}
                {/* FORM */}
                {/* ========================================= */}

                <form
                    className="space-y-6"
                    onSubmit={addCategory}
                >

                    {/* ========================================= */}
                    {/* CATEGORY INFORMATION */}
                    {/* ========================================= */}

                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

                        {/* CARD HEADER */}

                        <div className="border-b border-slate-100 px-6 py-5">

                            <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                    <Tag size={20} />
                                </div>

                                <div>

                                    <h3 className="font-bold text-slate-800">
                                        Category Information
                                    </h3>

                                    <p className="text-xs text-slate-400">
                                        Enter the name of the product category
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* FORM FIELD */}

                        <div className="p-6">

                            <div className="max-w-2xl">

                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Category Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. Fruits & Vegetables"
                                    required
                                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                />

                                <p className="mt-2 text-xs text-slate-400">
                                    Enter a unique name for the product category.
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* ========================================= */}
                    {/* FORM ACTIONS */}
                    {/* ========================================= */}

                    <div className="flex items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                        <Link
                            to="/admin/categories"
                            className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            <Save size={18} />

                            {loading ? "Saving..." : "Save Category"}

                        </button>

                    </div>

                </form>

            </main>

        </div>
    );
};

export default AddCategory;