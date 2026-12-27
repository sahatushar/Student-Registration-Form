
import React from "react";
import { useFormContext } from "react-hook-form";

const ReviewSubmit = () => {
  const { getValues } = useFormContext();
  const data = getValues();

  const sections = [
    {
      title: "Personal Details",
      icon: "👤",
      color: "blue",
      fields: [
        ["Full Name", data.fullname],
        ["Email Address", data.email],
        ["Phone Number", data.phone],
        ["Date of Birth", data.dob],
        ["Gender", data.gender],
        ["About Yourself", data.about],
      ],
    },
    {
      title: "Education Details",
      icon: "🎓",
      color: "indigo",
      fields: [
        ["Highest Qualification", data.qualification],
        ["Institution", data.institution],
        ["Board / University", data.board],
        ["Passing Year", data.passingYear],
        ["Percentage / CGPA", data.result],
        ["Current Course", data.currentCourse],
      ],
    },
    {
      title: "Additional Details",
      icon: "✨",
      color: "purple",
      fields: [
        ["Skills", data.skills],
        ["Hobbies / Interests", data.hobbies],
        ["Languages Known", data.language],
        ["Career Objective", data.career],
      ]
    }
  ];

  return (
    <div className="mt-8 space-y-6">

      {/* Review Heading */}
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
          📋
        </div>

        <h2 className="text-2xl font-bold text-slate-800">
          Review Your Details
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Please verify all your information before submitting.
        </p>
      </div>

      {/* Detail Sections */}
      {sections.map((section, index) => (
        <div
          key={section.title}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md"
        >
          {/* Section Header */}
          <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-xl">
              {section.icon}
            </span>

            <div>
              <h3 className="font-bold text-slate-800">
                {section.title}
              </h3>
              <p className="text-xs text-slate-500">
                Section {index + 1}
              </p>
            </div>
          </div>

          {/* Section Content */}
          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
            {section.fields.map(([label, value]) => (
              <div
                key={label}
                className="min-w-0"
              >
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {label}
                </p>

                <p className="break-words text-sm font-medium leading-relaxed text-slate-700">
                  {value || "Not provided"}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Confirmation Message */}
      <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <span className="text-xl">✅</span>
        <div>
          <p className="font-semibold text-emerald-800">
            Almost done!
          </p>
          <p className="mt-1 text-sm text-emerald-700">
            Please make sure all the details are correct before
            submitting your registration.
          </p>
        </div>
      </div>

    </div>
  );
};

export default ReviewSubmit;
