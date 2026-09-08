const ShowInitial = () => {
	const userData = localStorage.getItem("user");

	let user = null;

	try {
		user = userData ? JSON.parse(userData) : null;
	} catch (error) {
		console.error("Invalid user data in localStorage", error);
	}

	const getInitials = (name) => {
		if (!name) return "GU";

		const names = name.trim().split(/\s+/);

		const firstNameInitial = names[0]?.[0] || "";

		const lastNameInitial =
			names.length > 1
				? names[names.length - 1]?.[0]
				: "";

		return (firstNameInitial + lastNameInitial).toUpperCase();
	};

	return (
		<div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl font-bold text-indigo-600 shadow-lg">
			{getInitials(user?.name)}
		</div>
	);
};

export default ShowInitial;