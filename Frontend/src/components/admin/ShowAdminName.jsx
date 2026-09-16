const ShowAdminName = () => {
	const admin = JSON.parse(localStorage.getItem("admin") || "null");

	return (
		<div>
			<p className="text-sm font-semibold">
				{admin?.name
					? admin.name.charAt(0).toUpperCase() + admin.name.slice(1).toLowerCase()
					: "Guest"}
			</p>
		</div>
	);
};

export default ShowAdminName;