import React, { useEffect, useState } from "react";
import { getUser } from "../api/userApi";
import { useParams } from "react-router-dom";

export default function DetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser(id).then(setUser);
  }, [id]);

  if (!user) return <div className="container">Loading...</div>;

  return (
    <div className="container mt-4">
      <h2>사용자 상세 정보</h2>

      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>이름:</strong> {user.name}</p>
      <p><strong>전화번호:</strong> {user.phone}</p>
      <p><strong>성별:</strong> {user.gender}</p>
      <p><strong>생일:</strong> {new Date(user.birth).toLocaleDateString()}</p>
    </div>
  );
}