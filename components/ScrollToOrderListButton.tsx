"use client";

export default function ScrollToOrderListButton() {
  return (
    <button
      onClick={() => {
        const el = document.getElementById("operation-list");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }}
      className="mt-4 px-4 py-2 rounded-lg border border-border bg-transparent hover:bg-surface-variant text-sm font-medium transition-colors duration-150"
    >
      Go to Order List
    </button>
  );
}
