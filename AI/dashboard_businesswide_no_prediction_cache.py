import os
import sys
import json
import streamlit as st
import altair as alt
import pandas as pd
import numpy as np

# --------------------------------------------------
# 1. PROJECT CONFIGURATION
# --------------------------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(BASE_DIR, "src"))

from main import SupplyChainAI

st.set_page_config(
    page_title="Sales Forecasting & Inventory Optimization",
    page_icon="📦",
    layout="wide"
)

# --------------------------------------------------
# 2. LOAD PROJECT DATA
# --------------------------------------------------

@st.cache_resource
def load_ai():
    return SupplyChainAI()


@st.cache_data
def load_inventory():
    path = os.path.join(
        BASE_DIR,
        "dataset",
        "inventory_recommendations_demo.csv"
    )

    data = pd.read_csv(path)

    return data.rename(
        columns={"demo_current_stock": "current_stock"}
    )


@st.cache_data
def load_metrics():
    path = os.path.join(
        BASE_DIR,
        "models",
        "demand_forecasting_metrics.json"
    )

    with open(path, "r") as file:
        return json.load(file)


ai = load_ai()
inventory = load_inventory()
metrics = load_metrics()

history = ai.historical_data.copy()

# --------------------------------------------------
# 3. GENERATE COMBINED AI FORECASTS AND INVENTORY
# --------------------------------------------------

def generate_forecasts():
    # Deliberately do not cache predictions.
    # The forecasting model runs again whenever Streamlit reruns the dashboard.
    return ai.forecaster.forecast_future(
        historical_data=ai.historical_data,
        days=14
    )


forecasts = generate_forecasts()

# The existing model may use location as an internal feature.
# Its predictions are combined here so the dashboard shows one
# business-wide forecast for each product and date.
combined_forecasts = (
    forecasts
    .groupby(["product", "date"], as_index=False)["predicted_demand"]
    .sum()
    .sort_values(["product", "date"])
)

# Combine the physical stock available for each product.
combined_stock = (
    inventory
    .groupby("product", as_index=False)["current_stock"]
    .sum()
)

# Total AI-predicted demand over the next 14 days.
forecast_14_day = (
    combined_forecasts
    .groupby("product", as_index=False)["predicted_demand"]
    .sum()
    .rename(columns={"predicted_demand": "predicted_demand_14_days"})
)

combined_recommendations = forecast_14_day.merge(
    combined_stock,
    on="product",
    how="left"
)

combined_recommendations["current_stock"] = (
    combined_recommendations["current_stock"].fillna(0)
)

# Recommend only the quantity needed to cover forecast demand
# that is not already covered by available inventory.
combined_recommendations["recommended_order_quantity"] = np.ceil(
    (
        combined_recommendations["predicted_demand_14_days"]
        - combined_recommendations["current_stock"]
    ).clip(lower=0)
).astype(int)

combined_recommendations["reorder_status"] = np.where(
    combined_recommendations["recommended_order_quantity"] > 0,
    "REORDER REQUIRED",
    "STOCK SUFFICIENT"
)

# --------------------------------------------------
# 4. HEADER
# --------------------------------------------------

st.title("📦 Sales Forecasting & Inventory Optimization System")

st.caption(
    "AI-powered demand forecasting and inventory management for your entire business"
)

st.divider()

# --------------------------------------------------
# 5. KPI CARDS
# --------------------------------------------------

total_revenue = history["revenue"].sum()
products_tracked = history["product"].nunique()

critical_alerts = (
    combined_recommendations["reorder_status"] == "REORDER REQUIRED"
).sum()

mape = metrics.get("MAPE")

col1, col2, col3, col4 = st.columns(4)

col1.metric(
    "Total Historical Revenue",
    f"{total_revenue:,.0f}"
)

col2.metric(
    "Products Tracked",
    products_tracked
)

col3.metric(
    "Products Requiring Reorder",
    int(critical_alerts)
)

col4.metric(
    "Forecast MAPE",
    f"{mape:.2f}%" if mape is not None else "N/A"
)

st.caption(
    "All figures represent your total business inventory and sales. "
    "MAPE is forecast error, not forecast accuracy."
)

st.divider()

# --------------------------------------------------
# 6. PRODUCT FILTER
# --------------------------------------------------

st.subheader("Dashboard Filter")

selected_product = st.selectbox(
    "Select Product",
    sorted(history["product"].dropna().unique())
)

# Historical sales for the selected product, summed across the business.
selected_history = (
    history[history["product"] == selected_product]
    .groupby("date", as_index=False)["units_sold"]
    .sum()
    .sort_values("date")
)

# Future demand for the selected product, summed across the business.
selected_forecast = (
    combined_forecasts[
        combined_forecasts["product"] == selected_product
    ][["date", "predicted_demand"]]
    .sort_values("date")
)

selected_recommendation_rows = combined_recommendations[
    combined_recommendations["product"] == selected_product
]

if selected_recommendation_rows.empty:
    st.error("No combined inventory recommendation found for this product.")
    st.stop()

selected_recommendation = selected_recommendation_rows.iloc[0]

# --------------------------------------------------
# 7. OVERALL HISTORICAL SALES AND FUTURE DEMAND FORECAST
# --------------------------------------------------

st.subheader("📈 Overall Historical Sales & Future Demand Forecast")

actual_data = (
    selected_history.tail(30)[["date", "units_sold"]]
    .rename(columns={"units_sold": "Actual Sales"})
    .set_index("date")
)

future_data = (
    selected_forecast[["date", "predicted_demand"]]
    .rename(columns={"predicted_demand": "Forecast Demand"})
    .set_index("date")
)

combined_chart = actual_data.join(
    future_data,
    how="outer"
)

# Keep the chart values hidden on the graph; show the date on hover.
chart_data = (
    combined_chart
    .rename_axis("Date")
    .reset_index()
    .melt(
        id_vars="Date",
        var_name="Series",
        value_name="Demand"
    )
    .dropna(subset=["Demand"])
)

sales_chart = (
    alt.Chart(chart_data)
    .mark_line()
    .encode(
        x=alt.X("Date:T", title="Date"),
        y=alt.Y("Demand:Q", title="Units sold / forecast"),
        color=alt.Color("Series:N", title=""),
        tooltip=[
            alt.Tooltip("Date:T", title="Date", format="%b %d, %Y"),
            alt.Tooltip("Series:N", title="Type"),
            alt.Tooltip("Demand:Q", title="Units", format=",.0f")
        ]
    )
    .properties(height=380)
)

st.altair_chart(sales_chart, use_container_width=True)

st.caption(
    f"Actual sales and 14-day demand forecast for {selected_product}, "
    "using total business demand."
)

# --------------------------------------------------
# 8. REVENUE BY CATEGORY
# --------------------------------------------------

st.divider()

st.subheader("💰 Revenue by Category")

category_revenue = (
    history.groupby("category")["revenue"]
    .sum()
    .sort_values(ascending=True)
)

st.bar_chart(category_revenue)

# --------------------------------------------------
# 9. MONTHLY SALES TREND BY CATEGORY
# --------------------------------------------------

st.subheader("📊 Monthly Sales Trend by Category")

monthly_category_sales = history.copy()
monthly_category_sales["date"] = pd.to_datetime(
    monthly_category_sales["date"]
)
monthly_category_sales["month"] = (
    monthly_category_sales["date"].dt.to_period("M").dt.to_timestamp()
)

monthly_category_sales = (
    monthly_category_sales
    .groupby(["month", "category"], as_index=False)["units_sold"]
    .sum()
    .sort_values("month")
)

category_line_chart = (
    alt.Chart(monthly_category_sales)
    .mark_line(point=True)
    .encode(
        x=alt.X("month:T", title="Month", axis=alt.Axis(format="%b %Y")),
        y=alt.Y("units_sold:Q", title="Units sold"),
        color=alt.Color("category:N", title="Category"),
        tooltip=[
            alt.Tooltip("month:T", title="Month", format="%b %Y"),
            alt.Tooltip("category:N", title="Category"),
            alt.Tooltip("units_sold:Q", title="Units sold", format=",.0f")
        ]
    )
    .properties(height=360)
)

st.altair_chart(category_line_chart, use_container_width=True)

st.caption(
    "Each line represents a product category. Monthly sales are summed "
    "across your entire business."
)

# --------------------------------------------------
# 10. AI-BASED INVENTORY REORDER RECOMMENDATION
# --------------------------------------------------

st.divider()

st.subheader("📦 AI Inventory Reorder Recommendation")

selected_recommendation_rows = combined_recommendations[
    combined_recommendations["product"] == selected_product
]

if selected_recommendation_rows.empty:
    st.warning("No AI forecast or inventory record is available for this product.")
    st.stop()

selected_recommendation = selected_recommendation_rows.iloc[0]

current_stock = int(selected_recommendation["current_stock"])
predicted_demand = int(
    np.ceil(selected_recommendation["predicted_demand_14_days"])
)
order_quantity = int(
    selected_recommendation["recommended_order_quantity"]
)
reorder_status = str(selected_recommendation["reorder_status"])

st.markdown(
    f"AI recommendation for **{selected_product}** based on the next "
    "14 days of predicted demand."
)

if order_quantity > 0:
    st.warning(
        f"**Order {order_quantity:,} units of {selected_product}.** "
        f"The AI predicts demand for {predicted_demand:,} units over "
        f"the next 14 days, while current available stock is "
        f"{current_stock:,} units."
    )
else:
    st.success(
        f"**No order is needed for {selected_product} right now.** "
        f"Current stock ({current_stock:,}) is enough to cover the "
        f"predicted 14-day demand ({predicted_demand:,})."
    )

metric1, metric2, metric3 = st.columns(3)

metric1.metric(
    "AI-Predicted Demand (14 Days)",
    f"{predicted_demand:,} units"
)

metric2.metric(
    "Total Available Stock",
    f"{current_stock:,} units"
)

metric3.metric(
    "Recommended Order",
    f"{order_quantity:,} units"
)

# --------------------------------------------------
# 11. OVERALL REORDER SUMMARY FOR ALL PRODUCTS
# --------------------------------------------------

st.divider()

st.subheader("📋 Overall Inventory Reorder Summary")

table = combined_recommendations.copy()

table = table.rename(columns={
    "product": "Product",
    "predicted_demand_14_days": "AI Predicted Demand (14 Days)",
    "current_stock": "Current Stock",
    "recommended_order_quantity": "Recommended Order",
    "reorder_status": "Status"
})

display_columns = [
    "Product",
    "AI Predicted Demand (14 Days)",
    "Current Stock",
    "Recommended Order",
    "Status"
]

table = table[display_columns]

st.dataframe(
    table.style.map(
        lambda value: (
            "background-color: #ffcccc; color: #990000"
            if value == "REORDER REQUIRED"
            else "background-color: #d9f2df; color: #14532d"
        ),
        subset=["Status"]
    ).format({
        "AI Predicted Demand (14 Days)": "{:,.0f}",
        "Current Stock": "{:,.0f}",
        "Recommended Order": "{:,.0f}"
    }),
    use_container_width=True,
    hide_index=True
)

# --------------------------------------------------
# 12. FOOTER
# --------------------------------------------------

st.divider()

st.caption(
    "Supply Chain AI | Overall Demand Forecasting & Inventory Reorder Recommendations"
)
