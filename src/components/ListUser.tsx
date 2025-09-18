import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectUsers, deleteUser } from "../redux/userSlice";
import type { AppDispatch } from "../redux/store";

const ListUser: React.FC = () => {
  const users = useSelector(selectUsers);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách người dùng</h2>
      <table border={1} cellPadding={8} style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.userName}</td>
              <td>{u.gender}</td>
              <td>{u.dateBirth}</td>
              <td>{u.address}</td>
              <td>
                <button style={{ marginRight: "8px" }}>Sửa</button>
                <button onClick={() => dispatch(deleteUser(u.id))}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListUser;
