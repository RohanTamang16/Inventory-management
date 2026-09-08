const ShowEmail = ({ className = "" }) => {
	const user = JSON.parse(localStorage.getItem("user") || "null");

	return (
		<div>
			<p className={`mt-1 text-sm text-indigo-100 ${className}`}>
				{user?.email || "guest@gmail.com"}
			</p>
		</div>
	);
};

export default ShowEmail;