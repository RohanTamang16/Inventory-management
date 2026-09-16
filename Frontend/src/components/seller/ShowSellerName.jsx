
const ShowSellerName = () => {
    let seller = null;

    try {
        const sellerData = localStorage.getItem("seller");

        if (sellerData) {
            seller = JSON.parse(sellerData);
        }
    } catch (error) {
        console.error("Error reading seller from localStorage:", error);
    }

    const formattedName = seller?.name
        ? seller.name
              .split(" ")
              .map(
                  (word) =>
                      word.charAt(0).toUpperCase() +
                      word.slice(1).toLowerCase()
              )
              .join(" ")
        : "Guest";

    return (
        <div>
            <p className="text-sm font-semibold text-slate-900">
                {formattedName}
            </p>
        </div>
    );
};

export default ShowSellerName;

