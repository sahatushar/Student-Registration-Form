import React from "react";
import { useFormContext } from "react-hook-form";
const EducationDetails = () => {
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
            Education Details
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className={labelStyle}>Highest Qualification</label>
            <select {...register("qualification")} className={inputStyle}>
              <option value="">Select Qualification</option>
              <option value="higher-secondary">Higher Secondary (12th)</option>
              <option value="diploma">Diploma</option>
              <option value="undergraduate">Undergraduate</option>
              <option value="postgraduate">Postgraduate</option>
              <option value="other">Other</option>
            </select>
            {errors.qualification && (
              <p className="mt-1 text-sm text-red-500">
                {errors.qualification.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelStyle}>School/College Name</label>
            <input
              type="text"
              {...register("institution")}
              placeholder="Enter school/college name"
              className={inputStyle}
            />
            {errors.institution && (
              <p className="mt-1 text-sm text-red-500">
                {errors.institution.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelStyle}>Board / University</label>
            <input 
            type="text"
            {...register("board")}
            placeholder="Enter your board or university name"
            className={inputStyle}
            />
            {errors.board && (
              <p className="mt-1 text-sm text-red-500">
                {errors.board.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelStyle}>Passing Year</label>
            <select {...register("passingYear")} className={inputStyle}>
              <option value="">Select Passing Year</option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="other">Other</option>
            </select>
            {errors.passingYear && (
              <p className="mt-1 text-sm text-red-500">
                {errors.passingYear.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelStyle}>Percentage / CGPA</label>
            <input 
            type="number"
            {...register("result", {
              valueAsNumber : true
            })}
            placeholder="Enter percentage or CGPA"
            className={inputStyle}
            />
            {errors.result && (
              <p className="mt-1 text-sm text-red-500">
                {errors.result.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelStyle}>Current Course</label>
            <input type="text" 
            {...register("currentCourse")}
            placeholder="Enter your current course"
            className={inputStyle}
            />
            {errors.currentCourse && (
              <p className="mt-1 text-sm text-red-500">
                {errors.currentCourse.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationDetails;
