// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Hiển thị phần giới thiệu đầu trang chủ.
import React from "react"
import Heading from "../../common/Heading"
import "./hero.css"

const Hero = () => {
  return (
    <>
      <section className='hero'>
        <div className='container'>
          <Heading title='Khám phá vẻ đẹp Việt Nam' subtitle='Từ núi rừng Tây Bắc đến biển đảo phương Nam, tìm hành trình phù hợp với bạn.' />
        </div>
      </section>
    </>
  )
}

export default Hero
