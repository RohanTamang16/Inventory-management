const ShowAdminName = () => {
	const user = JSON.parse(localStorage.getItem("user") || "null");

	return (
		<div>
			<p className="text-sm font-semibold">
				{user?.name
					? user.name.charAt(0).toUpperCase() + user.name.slice(1).toLowerCase()
					: "Guest"}
			</p>
		</div>
	);
};

export default ShowAdminName;