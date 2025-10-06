"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFormData } from "@/features/form/formSlice";
import { RootState } from "@/redux/store";

type FormFields = {
  name: string;
  email: string;
  message: string;
  phone: string;
  address: string;
};

export default function Form() {
  const dispatch = useDispatch();
  const formDataList = useSelector(
    (state: RootState) => state.form.formDataList
  );

  const [form, setForm] = useState<FormFields>({
    name: "",
    email: "",
    message: "",
    phone: "",
    address: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(addFormData(form));
    setForm({
      name: "",
      email: "",
      message: "",
      phone: "",
      address: "",
    });
  };

  return (
    <main className="mainWrapper">
      <form onSubmit={handleSubmit} className="formWrapper">
        {["name", "email", "message", "phone", "address"].map((field) => (
          <div key={field} className="formField">
            <input
              type="text"
              name={field}
              placeholder={`Enter your ${field}`}
              value={form[field as keyof FormFields]}
              onChange={handleChange}
              required
              className="input"
            />
          </div>
        ))}
        <button type="submit" className="submitButton">
          Submit
        </button>
      </form>
      {/* Optional: Display submitted form data */}
      <section className="subWrapper">
        {formDataList.map((data, idx) => (
          <div key={idx} className="formWrapper">
            <p>{data.name}</p>
            <p>{data.email}</p>
            <p>{data.message}</p>
            <p>{data.phone}</p>
            <p>{data.address}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
