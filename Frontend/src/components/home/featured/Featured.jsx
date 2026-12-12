// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Hiển thị mục gợi ý lập kế hoạch chuyến đi.
import React from "react"
import Heading from "../../common/Heading"
import "./Featured.css"
import FeaturedCard from "./FeaturedCard"

const Featured = () => {
  return (
    <>
      <section className='featured background'>
        <div className='container'>
          <Heading title='Lên kế hoạch cho chuyến đi' subtitle='Tìm kiếm thông tin và lựa chọn hành trình phù hợp với bạn.' />
          <FeaturedCard />
        </div>
      </section>
    </>
  )
}

export default Featured
