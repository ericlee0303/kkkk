import React, { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/userApi";
import { Link } from "react-router-dom";

export default function ListPage() {
  const [users, setUsers] = useState([]);

  const load = () => {
    getUsers().then(setUsers);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container mt-4">

      <h2>사용자 목록</h2>

      <Link className="btn btn-primary mb-3" to="/create">
        + 사용자 추가
      </Link>

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>이름</th>
            <th>전화번호</th>
            <th>성별</th>
            <th>관리</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.phone}</td>
              <td>{u.gender}</td>

              <td>
                <Link className="btn btn-info btn-sm me-2" to={`/detail/${u.id}`}>
                  상세
                </Link>

                <Link className="btn btn-success btn-sm me-2" to={`/update/${u.id}`}>
                  수정
                </Link>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteUser(u.id).then(load)}
                >
                  삭제
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}