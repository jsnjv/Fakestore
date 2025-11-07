import React from "react";

export default function SkeletonCard() {
  return (
    <div className="bg-white shadow-lg rounded-xl p-4 flex flex-col animate-pulse">
      <div className="bg-gray-200 w-full h-40 rounded-md mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
      <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
      <div className="mt-auto h-10 bg-gray-200 rounded-lg w-full"></div>
    </div>
  );
}