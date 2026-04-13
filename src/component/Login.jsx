import {usenavigate} from "react-router-dom";
function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:3000/auth/login", data);

      localStorage.setItem("token", res.data.token); // store JWT
      navigate("/dashboard");

    } catch (err) {
      alert("Invalid Email/Password ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} />
      <input {...register("password")} />
      <button>Login</button>
    </form>
  );
}