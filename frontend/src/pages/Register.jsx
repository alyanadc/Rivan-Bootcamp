import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: handle register
    console.log("Register submit:", form);
  };

  return (
    <main className="flex min-h-screen items-start justify-center bg-white px-6 pt-20">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white shadow-[0_10px_25px_rgba(0,0,0,0.12)]">
        <div className="px-10 py-10">
          <h1 className="text-3xl font-semibold text-[#0a1f45]">Sign Up</h1>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-800">
                Username
              </label>
              <input
                name="username"
                value={form.username}
                onChange={onChange}
                type="text"
                className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-[#0a1f45] focus:ring-2 focus:ring-[#0a1f45]/20"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-800">
                Email
              </label>
              <input
                name="email"
                value={form.email}
                onChange={onChange}
                type="email"
                className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-[#0a1f45] focus:ring-2 focus:ring-[#0a1f45]/20"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-800">
                Password
              </label>
              <input
                name="password"
                value={form.password}
                onChange={onChange}
                type="password"
                className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-[#0a1f45] focus:ring-2 focus:ring-[#0a1f45]/20"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-800">
                Confirm Password
              </label>
              <input
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={onChange}
                type="password"
                className="h-10 w-full rounded-md border border-slate-300 px-3 text-sm outline-none focus:border-[#0a1f45] focus:ring-2 focus:ring-[#0a1f45]/20"
              />
            </div>

            <button
              type="submit"
              className="mt-2 h-10 w-full rounded-md bg-[#0a1f45] text-sm font-semibold text-white hover:opacity-95"
            >
              Register
            </button>

            <div className="pt-1">
              <Link
                to="/login"
                className="text-xs font-semibold text-[#0a1f45] hover:underline"
              >
                I already have an account.
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
