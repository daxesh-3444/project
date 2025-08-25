import { useForm, SubmitHandler } from "react-hook-form";
import "./App.css";

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors , isSubmitting },
  } = useForm();

   async    function onSubmit(data) {
    // Simulate an API call or form submission
    await new Promise((resolve) => setTimeout(resolve, 5000));
    console.log("Form submitted with data:", data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label> First Name:</label>
        <input
          className={errors.firstName ? "input-error" : ""}
          {...register("firstName", {
            required: true,
            minLength: { value: 5, message: "Minimum length is 5 characters" },
            maxLength: { value: 6, message: "Maximum length is 6  characters" },
          })}
        />
        {errors.firstName && (
          <p className="error-msg">{errors.firstName.message}</p>
        )}
      </div>
      <br />

      <div>
        <label> middle Name:</label>
        <input
          className={errors.firstName ? "input-error" : ""}
          {...register("middleName")}
        />
      </div>
      <br />

      <div>
        <label> Last Name:</label>
        <input
          className={errors.firstName ? "input-error" : ""}
          {...register("lastName", {
            pattern: {
              value: /^[A-Za-z]+$/i,
              message: "Last name  is not as per the rule ",
            },
          })}
        />
        {errors.lastName && (
          <p className="error-msg">{errors.lastName.message}</p>
        )}
      </div>
      <br />
      <input type="submit" disabled={isSubmitting} value={isSubmitting ? "Submitting..." : "Submit"}  />
    </form>
  );
}

export default App;
