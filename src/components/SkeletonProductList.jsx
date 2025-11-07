import React from "react";
import SkeletonCard from "./SkeletonCard";

export default function SkeletonProductList() {
  return (
    <div className="p-6 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, index) => <SkeletonCard key={index} />)}
    </div>
  );
}