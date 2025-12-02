"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-red-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold">
            Tony's Pizza
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-red-200 transition-colors">
              Home
            </Link>
            <Link href="/menu" className="hover:text-red-200 transition-colors">
              Menu
            </Link>
            <Link href="/contact" className="hover:text-red-200 transition-colors">
              Contact
            </Link>
          </nav>
          <button className="md:hidden">
            <span className="sr-only">Menu</span>
            <div className="w-6 h-6 flex flex-col justify-center">
              <span className="block w-full h-0.5 bg-white mb-1"></span>
              <span className="block w-full h-0.5 bg-white mb-1"></span>
              <span className="block w-full h-0.5 bg-white"></span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}