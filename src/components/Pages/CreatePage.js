import React, { useRef, useState } from "react";
import { createUser } from "../api/userApi";
import { useNavigate } from "react-router-dom";

export default function CreatePage() {
  const nav = useNavigate();

  const nameRef = useRef();
  const phoneRef = useRef();
  const genderRef = useRef();
  const birthRef = useRef();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    gender: "",
    birth: "",
  });

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = () => {
    // 유효성 체크
    if (form.name === "") return nameRef.current.focus();
    if (form.phone === "") return phoneRef.current.focus();
    if (form.gender === "") return genderRef.current.focus();
    if (form.birth === "") return birthRef.current.focus();

    createUser(form).then(() => nav("/list"));
  };

  return (
    <div className="container mt-4">

      <h2>사용자 생성</h2>

      <input ref={nameRef} name="name" placeholder="이름" className="form-control mb-2" onChange={change} />
      <input ref={phoneRef} name="phone" placeholder="전화번호" className="form-control mb-2" onChange={change} />
      <input ref={genderRef} name="gender" placeholder="성별" className="form-control mb-2" onChange={change} />
      <input ref={birthRef} name="birth" type="date" className="form-control mb-2" onChange={change} />

      <button className="btn btn-primary" onClick={submit}>추가</button>
    </div>
  );
}