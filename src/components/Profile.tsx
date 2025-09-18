import React from "react";
import { useSelector } from "react-redux";
import { selectUser } from "../redux/userSlice";

const Profile: React.FC = () => {
  const user = useSelector(selectUser);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Thông tin cá nhân</h2>
      <p><strong>Id:</strong> {user.id}</p>
      <p><strong>Họ và tên:</strong> {user.userName}</p>
      <p><strong>Giới tính:</strong> {user.gender}</p>
      <p><strong>Ngày sinh:</strong> {user.dateBirth}</p>
      <p><strong>Địa chỉ:</strong> {user.address}</p>
    </div>
  );
};

export default Profile;
