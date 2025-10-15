import React, { useState, useMemo } from "react";

const SearchSuggestion = () => {
  const [query, setQuery] = useState("");

  // Mock dataset (you can replace with API data)
  const items = [
    "Apple",
    "Apricot",
    "Avocado",
    "Banana",
    "Blackberry",
    "Blueberry",
    "Cherry",
    "Coconut",
    "Fig",
    "Grapes",
    "Guava",
    "Kiwi",
    "Lemon",
    "Mango",
    "Orange",
    "Papaya",
    "Peach",
    "Pineapple",
    "Strawberry",
    "Watermelon",
  ];

  // 🔍 useMemo for optimized filtering
  const filteredSuggestions = useMemo(() => {
    console.log("Filtering executed...");
    if (!query.trim()) return [];
    return items.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, items]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-4">
          🍎 Search Suggestion App
        </h1>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type a fruit name..."
          className="w-full border border-gray-300 rounded-md p-2 mb-3 focus:ring-2 focus:ring-blue-500"
        />

        {filteredSuggestions.length > 0 ? (
          <ul className="border border-gray-200 rounded-md divide-y divide-gray-200">
            {filteredSuggestions.map((suggestion, index) => (
              <li
                key={index}
                className="p-2 hover:bg-blue-100 cursor-pointer transition"
                onClick={() => setQuery(suggestion)}
              >
                {suggestion}
              </li>
            ))}
          </ul>
        ) : query ? (
          <p className="text-gray-500 text-center mt-3">No results found.</p>
        ) : null}
      </div>
    </div>
  );
};

export default SearchSuggestion;
