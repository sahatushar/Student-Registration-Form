import { useState } from "react";
import { useForm, FormProvider, set } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import schema from "./components/RegistrationSchema";
import PersonalDetails from "./components/PersonalDetails";
import EducationDetails from "./components/EducationDetails";
import AdditionalDetails from "./components/AdditionalDetails";
import ReviewSubmit from "./components/ReviewSubmit";

function App() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Create one form instance
  const methods = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
    shouldUnregister: false
  });

  const onSubmit = (data) => {
    console.log("Registraton Sucessful : ", data);
    setIsSubmitted(true);
  };

  const handleNext = async () => {
    let fields = [];
    if (step === 1) {
      fields = ["fullname", "email", "phone", "dob", "gender", "about"];
    } else if (step === 2) {
      fields = [
        "qualification",
        "institution",
        "board",
        "passingYear",
        "result",
        "currentCourse"
      ];
    } else if (step === 3) {
      fields = ["skills", "hobbies", "language", "career"];
    }
    const isValid = await methods.trigger(fields);

    if (isValid) {
      setStep(step + 1);
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="min-h-screen bg-linear-to-br from-blue-100 via-indigo-50 to-purple-100 flex items-center justify-center p-4 sm:p-8">
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="w-full max-w-3xl rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-indigo-200/50 sm:p-10"
        >
          {isSubmitted ? (
            <div className="py-12 text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-5xl text-emerald-600">
                ✓
              </div>

              <h2 className="text-3xl font-bold text-slate-800">
                Registration Successful!
              </h2>

              <p className="mt-3 text-slate-500">
                Your details have been submitted successfully.
              </p>

              <button
                type="button"
                onClick={() => {
                  methods.reset();
                  setStep(1);
                  setIsSubmitted(false);
                }}
                className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Start New Registration
              </button>
            </div>
          ) : (
            <>
              {/* Main Heading */}
              <div className="text-center">
                <h1 className="text-2xl font-bold tracking-tight underline text-slate-800 sm:text-3xl">
                  Student Registration
                </h1>

                <h2 className="mt-4 text-lg font-semibold text-blue-600">
                  Current Step: {step} of 4
                </h2>
              </div>
              {/* Page Component */}
              {step === 1 && <PersonalDetails />}
              {step === 2 && <EducationDetails />}
              {step === 3 && <AdditionalDetails />}
              {step === 4 && <ReviewSubmit />}

              {/* Navigation */}
              <div className="mt-8 flex justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setStep(step - 1);
                  }}
                  disabled={step === 1}
                  className="rounded-xl bg-slate-200 px-6 py-3 disabled:opacity-40"
                >
                  Previous
                </button>

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNext();
                    }}
                    className="rounded-xl bg-blue-600 px-6 py-3 text-white"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="group relative overflow-hidden rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-8 py-3 font-semibold text-white shadow-lg shadow-indigo-300/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-400/50 active:translate-y-0 active:scale-95"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Submit Registration
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </button>
                )}
              </div>
            </>
          )}
        </form>
      </div>
    </FormProvider>
  );
}

export default App;
