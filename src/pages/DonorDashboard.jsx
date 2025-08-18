import React from "react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-start w-full font-sans">
      <header className="w-full bg-white shadow py-6 px-4 flex flex-col md:flex-row items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-green-700">
          Welcome to Your Dashboard
        </h1>
        {/* Placeholder for profile dropdown or user info */}
      </header>
      <main className="w-full max-w-4xl mt-12 px-4 flex flex-col items-center">
        <div className="bg-white rounded-xl shadow p-8 w-full text-center">
          <h2 className="text-xl font-semibold text-green-800 mb-4">Hello!</h2>
          <p className="text-green-700 mb-2">
            This is your personalized dashboard. Here you can track your
            donations, update your profile, and explore new NGOs to support.
          </p>
          <p className="text-green-600">
            We'll add more features here step by step.
          </p>
        </div>
      </main>
    </div>
  );
}
