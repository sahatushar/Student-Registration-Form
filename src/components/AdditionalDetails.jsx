import React from "react";
import { useFormContext } from "react-hook-form";
const AdditionalDetails = () => {
  const {
    register,
    formState: { errors }
  } = useFormContext();

  const inputStyle =
    "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelStyle = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div>
      <div className="w-full max-w-3xl rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-indigo-200/50 sm:p-10">
        <div className="mb-8 text-center">
          <h2 className="flex justify-center text-2xl font-bold underline mt-[-15px]">
            Additional Details
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className={labelStyle}>Skills</label>
            <textarea
              {...register("skills")}
              rows={4}
              placeholder="Tell us about your skills ..."
              className={`${inputStyle} resize-none`}
            ></textarea>
            {errors.skills && (
              <p className="mt-1 text-sm text-red-500">
                {errors.skills.message}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className={labelStyle}>Hobbies / Interests</label>
            <textarea
              {...register("hobbies")}
              rows={4}
              placeholder="Tell us about your hobbies and interests"
              className={`${inputStyle} resize-none`}
            ></textarea>
            {errors.hobbies && (
              <p className="mt-1 text-sm text-red-500">
                {errors.hobbies.message}
              </p>
            )}
          </div>

            <div>
              <label className={labelStyle}>Languages Known</label>
              <input 
              type="text"
              {...register("language")}
              placeholder="Which Languages do you know"
              className={inputStyle}
              />
              {errors.language && (
              <p className="mt-1 text-sm text-red-500">
                {errors.language.message}
              </p>
            )}
            </div>

            <div className="md:col-span-2">
            <label className={labelStyle}>Career Objective</label>
            <textarea
              {...register("career")}
              rows={4}
              placeholder="Write a brief overview of your professional goals..."
              className={`${inputStyle} resize-none`}
            ></textarea>
            {errors.career && (
              <p className="mt-1 text-sm text-red-500">
                {errors.career.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdditionalDetails;
