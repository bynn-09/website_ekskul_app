import { useForm } from "react-hook-form";
import { Footer } from "../components/utils";
const Register = () => {
  const { register, handleSubmit, formState } = useForm();
  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <section className="min-h-screen flex flex-col bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 ">
      <div className="flex-1 flex items-center justify-center">
      <form
        className="w-full max-w-lg bg-gradient-to-br from-blue-950 to-green-900/20 p-6 rounded-lg backdrop-blur-md border border-blue-500/20 space-y-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h1 className="text-4xl font-bold text-white mb-6">Register</h1>
        <label
          className="block text-white text-sm font-medium mb-2"
          htmlFor="namaLengkap"
        >
          Nama Lengkap
        </label>
        {formState.errors.namaLengkap && (
          <span className="text-red-500 text-sm">This field is required</span>
        )}
        <input
          className="w-full px-4 py-2 rounded-md bg-white bg-opacity-20 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="text"
          name="NamaLengkap"
          placeholder="Enter your full name"
          {...register("namaLengkap", { required: true })}
        />
        <div className="w-full flex gap-2 justify-start">
          <div className="flex items-center gap-2">
            <label
              htmlFor="kelas_10"
              className="text-white text-sm font-medium"
            >
              Kelas 10
            </label>
            <input
              type="radio"
              name="kelas"
              value={"Kelas 10"}
              className="border-none"
              {...register("kelas", { required: true })}
            />
          </div>
          <div className=" flex px-2 items-center gap-2">
            <label
              htmlFor="kelas_11"
              className="text-white text-sm font-medium"
            >
              Kelas 11
            </label>
            <input
              {...register("kelas", { required: true })}
              value={"Kelas 11"}
              type="radio"
              name="kelas"
              id="kelas_11"
            />
            {formState.errors.kelas && (
              <span className="text-red-500 text-sm">Kelas tidak boleh kosong </span>
            )}
          </div>
        </div>
        <div className=" flex flex-col">
          <label htmlFor="major" className="text-white text-sm font-medium">
            Jurusan
          </label>
          {formState.errors.major && (
            <span className="text-red-500 text-sm">
              Pilih Jurusan yang tersedia
            </span>
          )}
          <select
            name="major"
            id=""
            className="w-1/2 mt-2 px-2 py-2 rounded-md bg-white bg-opacity-20 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
            {...register("major", { required: true })}
          >
            <option value="" disabled selected>
              Pilih Jurusan
            </option>
            <option value={"RPL"}>RPL</option>
            <option value={"DKV-1"}>DKV-1</option>
            <option value={"DKV-2"}>DKV-2</option>
            <option value={"AKL-1"}>AKL-1</option>
            <option value={"AKL-2"}>AKL-2</option>
            <option value={"MPLB"}>MPLB</option>
            <option value={"ANIMASI"}>ANIMASI</option>
            <option value={"BR-1"}>BR-1</option>
            <option value={"BR-2"}>BR-2</option>
          </select>
        </div>
        <label
          htmlFor="username"
          className="block text-white text-sm font-medium mb-2"
        >
          Username
        </label>
        {formState.errors.username && (
          <span className="text-red-500 text-sm">
            Username minimal 4 karakter
          </span>
        )}
        <input
          type="text"
          id="username"
          placeholder="make your username"
          className="w-full px-4 py-2 rounded-md bg-white bg-opacity-20 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          {...register("username", { required: true, minLength: 4 })}
        />
        <label
          className="block text-white text-sm font-medium mb-2"
          htmlFor="email"
        >
          Email
        </label>
        {formState.errors.email && (
          <span className="text-red-500 text-sm">Email harus berisi @</span>
        )}
        <input
          className="w-full px-4 py-2 rounded-md bg-white bg-opacity-20 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="email"
          id="email"
          placeholder="Enter your email"
          {...register("email", {
            required: true,
            validate: (value) => value.includes("@"),
            minLength: 6,
          })}
        />
        <label
          className="block text-white text-sm font-medium mb-2"
          htmlFor="password"
        >
          Password
        </label>
        {formState.errors.password && (
          <span className="text-red-500 text-sm">
            Password minimal 6 karakter
          </span>
        )}
        <input
          className="w-full px-4 py-2 rounded-md bg-white bg-opacity-20 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="password"
          id="password"
          placeholder="Enter your password"
          {...register("password", { required: true, minLength: 6 })}
        />

        <button
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md transition duration-300"
          type="submit"
        >
          Submit
        </button>
      </form>
      </div>
      <Footer />
    </section>
  );
};
export default Register;
