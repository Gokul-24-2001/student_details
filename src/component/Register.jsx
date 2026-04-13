import { useForm } from 'react-hook-form'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function Register() {
  const { register, handleSubmit, formState: { errors }, } = useForm();
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    try {
      console.log("Sending Data:", data);

      const res = await axios.post(
        "http://localhost:5000/users/register",
        data
      );

      console.log("Response:", res.data);
      alert("User Registered Successfully");
       navigate("/login");

    } catch (error) {
      console.log("Error:", error);
      alert("Registration Failed ");
    }
  }
  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="username">Username:</label>
        <input
          {...register("username", { required: "Username is required" })}
          type="text"
          id="username"
          name="username"
          placeholder="Enter username"

        />
        {errors.username && <p>{errors.username.message}</p>}
        <label htmlFor="email">Email:</label>
        <input
          {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" } })}
          type="email"
          id="email"
          name="email"
          placeholder="example@email.com"

        />
        {errors.email && <p>{errors.email.message}</p>}

        <label htmlFor="password">Password:</label>
        <input
          {...register("password", { required: "Password is required", minLength: { value: 8, message: "Password must be at least 8 characters" } })}
          type="password"
          id="password"
          name="password"
          placeholder="Min 8 characters"

        />
        {errors.password && <p>{errors.password.message}</p>}

        <button type="submit">Log In</button>
      </form>
    </div>
  );
}
export default Register;