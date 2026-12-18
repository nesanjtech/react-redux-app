import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addMember } from "../redux/memberSlice";
import PageHeader from "../components/PageHeader";

const initialValues = { name: "", email: "", age: "", address: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  else if (values.name.trim().length < 2)
    errors.name = "Name must contain at least 2 characters.";

  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Enter a valid email address.";

  if (values.age === "") errors.age = "Age is required.";
  else if (
    !/^\d+$/.test(values.age) ||
    Number(values.age) < 1 ||
    Number(values.age) > 120
  )
    errors.age = "Age must be a number between 1 and 120.";

  if (!values.address.trim()) errors.address = "Address is required.";
  else if (values.address.trim().length < 5)
    errors.address = "Please enter a more complete address.";

  return errors;
}


const Form = () => {
 const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    dispatch(
      addMember({
        name: values.name.trim(),
        email: values.email.trim(),
        age: Number(values.age),
        address: values.address.trim(),
      }),
    );
    setValues(initialValues);
    navigate("/members");
  };


  const fields = [
    {
      name: "name",
      label: "Name",
      placeholder: "Enter Name",
      type: "text",
    },
    {
      name: "email",
      label: "Email",
      placeholder: "Enter Email",
      type: "email",
    },
    {
      name: "age",
      label: "Age",
      placeholder: "Enter Age",
      type: "number",
    },
    {
      name: "address",
      label: "Address",
      placeholder: "Enter Address",
      type: "textArea",
    },
  ];

  return (
    <main className="container py-5">
      <PageHeader
        eyebrow="ADD A NEW RECORD"
        title="Member Registration"
        description="Complete all four fields. Your validated details will appear on the Members page."
      />
      <section className="content-card form-card mx-auto">
        <form onSubmit={handleSubmit} noValidate>
          {fields.map((field) => (
            <div key={field.name}>
              <label className="form-label fw-semibold" htmlFor={field.name}>
                {field.label}
              </label>
              {field.type === "textArea" ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  rows="3"
                  className={`form-control mb-3 ${errors[field.name] ? "is-invalid" : ""}`}
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  onChange={handleChange}
                />
              ) : (
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  min={field.name === "age" ? 1 : undefined}
                  max={field.name === "age" ? 120 : undefined}
                  className={`form-control mb-3 ${errors[field.name] ? "is-invalid" : ""}`}
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  onChange={handleChange}
                />
              )}
              {errors[field.name] && (
                <div className="invalid-feedback">{errors[field.name]}</div>
              )}
            </div>
          ))}
          <button type="submit" className="btn btn-primary btn-lg w-100 mt-2">
            Submit Details
          </button>
        </form>
      </section>
    </main>
  );
};

export default Form;
