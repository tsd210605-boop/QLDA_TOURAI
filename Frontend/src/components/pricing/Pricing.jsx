// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Hiển thị trang giới thiệu mức giá.
import React from "react"
import Back from "../common/Back"
import PriceCard from "../home/price/PriceCard"
import img from "../images/christmas.jpg"
import "../home/price/price.css"

const Pricing = () => {
  return (
    <>
      <section className='pricing mb'>
        <Back name='Hành trình của bạn, ưu tiên của chúng tôi' title="Khám phá các hành trình theo mùa." cover={img} />
        <div className='price container'>
          <PriceCard />
        </div>
      </section>
    </>
  )
}

export default Pricing
