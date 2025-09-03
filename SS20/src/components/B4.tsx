import React, { useEffect, useState } from 'react'

export default function B4() {
  const [name, setName] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  }

  useEffect(() => {
    // if (name) {
    //   document.title = `Chào, ${name}`;
    // } else {
    //   document.title = "Trang web của bạn";
    // }
    document.title = name ? `Chào, ${name}` : "Trang web của bạn"
  }, [name]); 

  return (
    <div>
      <h2>Chào mừng bạn đến với trang của chúng tôi</h2>
      <input type="text" value={name} name='name' placeholder="Nhập tên của bạn" onChange={handleChange}/>
      <p>Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường trên</p>
    </div>
  )
}
