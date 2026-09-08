const ShowName = () => {
	const user = JSON.parse(localStorage.getItem("user") || "null");

	return (
		<div>
			<h3 className="mt-1 text-2xl font-bold text-white">
				{user?.name
					? user.name.charAt(0).toUpperCase() + user.name.slice(1).toLowerCase()
					: "Guest"}
			</h3>
		</div>
	);
};

export default ShowName;