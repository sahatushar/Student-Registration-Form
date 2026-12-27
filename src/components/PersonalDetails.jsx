import React from "react";
import { useFormContext } from "react-hook-form";
const PersonalDetails = () => {

  //   function handleChange(e) {
  //     const { name, value } = e.target;

  //     setFormData((prevData) => ({
  //       ...prevData,
  //       [name]: value
  //     }));
  //   }
  const {
  register,
  formState: { errors }
} = useFormContext();

  const inputStyle =
    "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelStyle = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div>
      <div
        className="w-full max-w-3xl rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-indigo-200/50 sm:p-10"
      >
        {/* Heading */}
        <div className="mb-8 text-center">
          {/* <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
            Student Registration
          </h1>

          <h2 className="mt-4 text-lg font-semibold text-blue-600">
            Current Step: {step}
          </h2> */}
          <h2 className="flex justify-center text-2xl font-bold underline mt-[-25px]">Personal Details</h2>
          <p className="mt-4 text-sm text-slate-500">
            Fill in your details to get started.
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-linear-to-r from-blue-500 to-purple-500"></div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Full Name */}
          <div>
            <label className={labelStyle}>Full Name</label>
            <input
              type="text"
              {...register(
                "fullname"
                // required: "Full Name is required",
                // minLength: {
                //   value: 3,
                //   message: "Minimum 3 characters required"
                // },
                // maxLength: {
                //   value: 30,
                //   message: "Maximum 30 characters allowed"
                // }
              )}
              placeholder="Enter your full name"
              className={inputStyle}
            />
            {errors.fullname && (
              <p className="mt-1 text-sm text-red-500">
                {errors.fullname.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className={labelStyle}>Email Address</label>
            <input
              type="email"
              {...register(
                "email"
                // required: "Email is required",
                // pattern: {
                //   value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                //   message: "Please enter a valid email address"
                // }
              )}
              placeholder="example@gmail.com"
              className={inputStyle}
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className={labelStyle}>Phone Number</label>
            <input
              type="tel"
              {...register(
                "phone"
                // required: "Phone number is required",
                // pattern: {
                //   value: /^\d{10}$/,
                //   message: "Please enter a valid phone number"
                // }
              )}
              placeholder="Enter your phone number"
              className={inputStyle}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Date of Birth */}
          <div>
            <label className={labelStyle}>Date of Birth</label>
            <input
              type="date"
              {...register(
                "dob"
                // required: "Date of birth is required",
                // validate: (value) => {
                //   const birthdate = new Date(value);
                //   const today = new Date();
                //   let ageDifference =
                //     today.getFullYear() - birthdate.getFullYear();
                //   // console.log(ageDifference);
                //   if (birthdate.getMonth() > today.getMonth()) {
                //     ageDifference--;
                //   }
                //   if (
                //     birthdate.getMonth() === today.getMonth() &&
                //     birthdate.getDate() > today.getDate()
                //   ) {
                //     ageDifference--;
                //   }
                //   return (
                //     ageDifference >= 18 || "You must be at least 18 years old"
                //   );
                // }
              )}
              className={inputStyle}
            />

            {errors.dob && (
              <p className="mt-1 text-sm text-red-500">{errors.dob.message}</p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className={labelStyle}>Gender</label>
            <select
              {...register(
                "gender"
                // required: "Please select a gender"
              )}
              className={inputStyle}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && (
              <p className="mt-1 text-sm text-red-500">
                {errors.gender.message}
              </p>
            )}
          </div>

          {/* About */}
          <div className="md:col-span-2">
            <label className={labelStyle}>About Yourself</label>
            <textarea
              {...register(
                "about"
                // required: "This field is required",
                // minLength: {
                //   value: 20,
                //   message: "Minimum 20 characters required"
                // },
                // maxLength: {
                //   value: 200,
                //   message: "Maximum 200 characters allowed"
                // }
              )}
              rows="4"
              placeholder="Tell us something about yourself..."
              className={`${inputStyle} resize-none`}
            ></textarea>
            {errors.about && (
              <p className="mt-1 text-sm text-red-500">
                {errors.about.message}
              </p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        {/* <button
          type="submit"
          className="mt-8 w-full rounded-xl bg-linear-to-r from-blue-600 to-purple-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-purple-700 hover:shadow-xl active:translate-y-0"
        >
          Submit Registration
        </button>

        <p className="mt-5 text-center text-xs text-slate-400">
          Please ensure all your details are correct before submitting.
        </p> */}
      </div>
    </div>
  );
};

export default PersonalDetails;
