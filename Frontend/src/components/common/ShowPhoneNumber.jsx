const ShowPhoneNumber = () => {
	const user = JSON.parse(localStorage.getItem("user"));

	return (
		<p className="mt-1 text-sm font-semibold text-slate-700">
            { user?.phone_number || "+977 98XXXXXXXX"}
            </p>
	);
};
export default ShowPhoneNumber;