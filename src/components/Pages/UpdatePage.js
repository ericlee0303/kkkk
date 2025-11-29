import React, { useEffect, useState, useRef } from "react";
import { getUser, updateUser } from "../api/userApi";
import { useParams } from "react-router-dom";

export default function UpdatePage() {
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    gender: "",
    birth: "",
  });

  const [count, setCount] = useState(0); // 수정 횟수

  const nameRef = useRef();
  const phoneRef = useRef();
  const genderRef = useRef();
  const birthRef = useRef();

  useEffect(() => {
    getUser(id).then((data) => setForm(data));
  }, [id]);

  const change = async (e) => {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);

    // 유효성 체크
    if (updated.name === "") return nameRef.current.focus();
    if (updated.phone === "") return phoneRef.current.focus();
    if (updated.gender === "") return genderRef.current.focus();
    if (updated.birth === "") return birthRef.current.focus();

    // 즉시 API 반영
    await updateUser(id, updated);

    // 변경 횟수 증가
    setCount((c) => c + 1);
  };

  return (
    <div className="container mt-4">

      <h2>사용자 정보 수정</h2>
      <p>총 수정 횟수: {count}</p>

      <input ref={nameRef} name="name" value={form.name} placeholder="이름" className="form-control mb-2" onChange={change} />
      <input ref={phoneRef} name="phone" value={form.phone} placeholder="전화번호" className="form-control mb-2" onChange={change} />
      <input ref={genderRef} name="gender" value={form.gender} placeholder="성별" className="form-control mb-2" onChange={change} />
      <input ref={birthRef} name="birth" type="date" value={form.birth} className="form-control mb-2" onChange={change} />

    </div>
  );
}