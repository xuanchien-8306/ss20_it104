// import React, { useEffect } from 'react'
import { useEffect } from 'react';
export default function B3() {
    useEffect(() => {
        console.log("Components đã được render lần đầu");
    }, []);
  return (
    <div>
        <h2>Chào mừng bạn đến với ứng dụng của chúng tôi</h2>
    </div>
  )
}
