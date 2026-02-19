import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useForm from "../hooks/useForm";
import Input from "./Input";
import Button from "./Button";

const LoginForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const { values, errors, handleInputChange, validate } = useForm({
    email: "",
    password: "",
  });
  
  const validationSchema = {
    email: (val) => (!val ? "Email is required" : !/\S+@\S+\.\S+/.test(val) ? "Invalid email format" : null),
    password: (val) => (!val ? "Password is required" : val.length < 6 ? "Password must be at least 6 characters" : null),
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate(validationSchema)) return;

    setIsSubmitting(true);
    // Simulating login
    setTimeout(() => {
      setIsSubmitting(false);
      navigate("/home");
    }, 1500);
  };

  return (
    <div className="max-w-md w-full p-8 rounded-xl bg-white border border-gray-200 shadow-lg">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
          Welcome Back
        </h2>
        <p className="text-gray-600">
          Enter your credentials to continue.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Email Address"
          name="email"
          type="email"
          placeholder="example@email.com"
          value={values.email}
          onChange={handleInputChange}
          error={errors.email}
        />

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          value={values.password}
          onChange={handleInputChange}
          error={errors.password}
        />

        <div className="mt-2">
          <Button type="submit" loading={isSubmitting} className="w-full">
            Sign in
          </Button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
