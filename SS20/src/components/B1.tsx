import React, { useState } from 'react'

export default function B1() {
    const [leng, setLeng] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLeng(e.target.value);
    }
      const lengthWithoutSpaces = leng.replace(/\s/g, "").length; // không tính dấu cách

  return (
    <div>
        <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
        <input type="text" onChange={handleChange}/>
        <p style={{color:"red"}}>{lengthWithoutSpaces > 5 ? "" : "Chuỗi nhập vào phải lớn hơn 5 ký tự" }</p>
    </div>
  )
}
