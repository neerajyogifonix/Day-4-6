import React from "react";
import { useForm } from "react-hook-form";

function Form({ handelFormSubmitData }) {
  const { register, handleSubmit, reset } = useForm();

  const handelFormSubmit = (data) => {
    // console.log(data)
    const updatedData = { status: false, ...data };
    handelFormSubmitData(updatedData);
    reset();
  };

  return (
    <div
      id="createTask"
      className="md:mx-5 p-3 rounded-xl shadow-xl border border-purple-200 
                 bg-gradient-to-r from-[#fdf6e3]/50 via-[#eaeaff]/50 to-[#f7ecff]/50 backdrop-blur-lg"
    >
      {/* Heading */}
      <div className="flex items-center gap-4 mb-16">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-purple-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 4v16m8-8H4" />
        </svg>
        <h1 className="text-2xl font-bold tracking-wide text-gray-800 drop-shadow-md">
          Create New Task
        </h1>
      </div>

      {/* Form */}
      <form
        className="flex flex-col gap-6"
        onSubmit={handleSubmit(handelFormSubmit)}
      >
        <input
          {...register("taskName")}
          className="w-full px-6 py-4 text-lg border-purple-200 rounded-2xl bg-white/30 text-gray-800 placeholder-gray-600 outline-none border focus:border-purple-400 focus:bg-white/40 transition"
          type="text"
          placeholder="Task Name"
        />
        <input
          {...register("description")}
          className="w-full px-6 py-4 text-lg border-purple-200 rounded-2xl bg-white/30 text-gray-800 placeholder-gray-600 outline-none border focus:border-purple-400 focus:bg-white/40 transition"
          type="text"
          placeholder="Task Description"
        />

        {/* Priority Radio Buttons */}
        <div className="flex flex-col gap-3 px-2 w-full">
          <label className="text-gray-700 font-semibold">Priority</label>
          <div className="flex gap-6 mx-auto">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                {...register("priority")}
                type="radio"
                value="Low"
                className="text-green-500 focus:ring-green-400"
              />
              <span className="text-green-600 font-medium">Low</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                {...register("priority")}
                type="radio"
                value="Medium"
                className="text-yellow-500 focus:ring-yellow-400"
              />
              <span className="text-yellow-600 font-medium">Medium</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                {...register("priority")}
                type="radio"
                value="High"
                className="text-red-500 focus:ring-red-400"
              />
              <span className="text-red-600 font-medium">High</span>
            </label>
          </div>
        </div>

        <button className="w-full mt-8 py-4 rounded-3xl bg-purple-500 text-white font-bold text-lg hover:bg-purple-400 transition shadow-lg">
          Submit Task
        </button>
      </form>
    </div>
  );
}

export default Form;
