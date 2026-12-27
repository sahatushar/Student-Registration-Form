import { z } from "zod";
const schema = z.object({
  fullname: z
    .string()
    .min(1, "Full name is required")
    .min(3, "Minimum 3 characters required")
    .max(30, "Maximum 30 characters allowed"),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email adress"),

  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[0-9]{10}$/, {
      message: "Please enter a valid phone number"
    }),

  dob: z
    .string()
    .min(1, "Date of Birth is required")
    .refine(
      (value) => {
        const birthdate = new Date(value);
        const today = new Date();
        let ageDifference = today.getFullYear() - birthdate.getFullYear();
        // console.log(ageDifference);
        if (birthdate.getMonth() > today.getMonth()) {
          ageDifference--;
        }
        if (
          birthdate.getMonth() === today.getMonth() &&
          birthdate.getDate() > today.getDate()
        ) {
          ageDifference--;
        }
        return ageDifference>=18;
      },
      {
        message: "You must be t least 18 years old"
      }
    ),

  gender: z.string()
  .min(1,"Please select your gender"),

  about: z.string()
  .min(1,"This field is required")
  .min(20,"Minimum 20 characters required")
  .max(200,"Maximum 200 characters allowed"),

  qualification: z.string()
  .min(1,"Please select your highest qualification"),

  institution : z.string()
  .min(1,"Please enter your school / college name"),

  board : z.string()
  .min(1,"Please enter your board name"),

  passingYear : z.string()
  .min(1,"Please select your passing year"),

  result : z.number()
  .min(1,"Please enter your percentage or CGPA"),

  currentCourse : z.string()
  .min(1,"Please enter your current course"),

  skills : z.string()
  .min(1,"This field is required")
  .min(10,"Minimum 10 characters required")
  .max(200,"Maximum 200 characters allowed"),

  hobbies : z.string()
  .min(1,"This field is required")
  .min(10,"Minimum 10 characters required")
  .max(200,"Maximum 200 characters allowed"),

  language : z.string()
  .min(1,"This field is required")
  .min(5,"Minimum 5 characters required")
  .max(50,"Maximum 50 characters allowed"),

  career : z.string()
  .min(1,"This field is required")
  .min(10,"Minimum 10 characters required")
  .max(100,"Maximum 100 characters allowed")
});

export default schema;

