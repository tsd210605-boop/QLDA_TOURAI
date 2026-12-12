// Người thực hiện (theo Git, người đưa tệp vào kho): DuyTS
// Ngày ghi nhận trong Git: 24/10/2026
// Mô tả: Khai báo dữ liệu hiển thị dùng chung cho menu và các mục trên trang.
/* NAV MENU */
export const nav = [
  {
    text: "Trang chủ",
    path: "/",
  },
  {
    text: "Điểm đến",
    path: "/destinations",
  },
  {
    text: "Tour du lịch",
    path: "/packages",
  },
  {
    text: "Đặt tour",
    path: "/bookings",
  },
  {
    text: "Giới thiệu",
    path: "/about",
  },
  {
    text: "Liên hệ",
    path: "/contact",
  },
]

/* HERO IMAGES */
export const featured = [
  {
    cover: "../images/hero/search.png",
    name: "Tìm kiếm tour",
    total: "Tìm kiếm và lọc theo nhu cầu",
  },
  {
    cover: "../images/hero/time.png",
    name: "24 giờ",
    total: "Tra cứu lịch khởi hành",
  },
  {
    cover: "../images/hero/listing.png",
    name: "Thông tin chi tiết",
    total: "Lịch trình và hình ảnh trực quan",
  },
  {
    cover: "../images/hero/price.png",
    name: "Giá tour rõ ràng",
    total: "Ngân sách phù hợp từng hành trình",
  },
  {
    cover: "../images/hero/booking.png",
    name: "Đặt tour thuận tiện",
    total: "Thao tác nhanh chóng, dễ dàng",
  },
]

/* PLACES */
export const list = [
  {
    "id": 1,
    "cover": "/images/vietnam/sa-pa.jpg",
    "name": "Sa Pa mùa mây - 3 ngày 2 đêm",
    "location": "Bản Cát Cát, thung lũng Mường Hoa và bản Tả Van",
    "category": "Thiên nhiên và khám phá",
    "price": 2990000,
    "type": ""
  },
  {
    "id": 2,
    "cover": "/images/vietnam/da-lat.jpg",
    "name": "Đà Lạt ngàn hoa - 3 ngày 2 đêm",
    "location": "Đồi chè Cầu Đất, hồ Xuân Hương và quảng trường Lâm Viên",
    "category": "Thiên nhiên và khám phá",
    "price": 2490000,
    "type": ""
  },
  {
    "id": 3,
    "cover": "/images/vietnam/ninh-binh.jpg",
    "name": "Tràng An - Hang Múa - 1 ngày",
    "location": "Du thuyền Tràng An, Hang Múa và cảnh quan Ninh Bình",
    "category": "Thiên nhiên và khám phá",
    "price": 990000,
    "type": ""
  },
  {
    "id": 4,
    "cover": "/images/vietnam/ninh-binh.jpg",
    "name": "Hoa Lư - Tràng An - 2 ngày 1 đêm",
    "location": "Cố đô Hoa Lư, quần thể Tràng An và chùa Bái Đính",
    "category": "Văn hóa và di sản",
    "price": 1890000,
    "type": ""
  },
  {
    "id": 5,
    "cover": "/images/vietnam/hoi-an.jpg",
    "name": "Hội An - Mỹ Sơn - 1 ngày",
    "location": "Phố cổ Hội An, Chùa Cầu và thánh địa Mỹ Sơn",
    "category": "Văn hóa và di sản",
    "price": 1190000,
    "type": ""
  },
  {
    "id": 6,
    "cover": "/images/vietnam/ha-noi.jpg",
    "name": "Hà Nội nghìn năm văn hiến - 1 ngày",
    "location": "Hồ Hoàn Kiếm, Văn Miếu và Hoàng thành Thăng Long",
    "category": "Văn hóa và di sản",
    "price": 790000,
    "type": ""
  },
  {
    "id": 7,
    "cover": "/images/vietnam/ha-noi.jpg",
    "name": "Ẩm thực phố cổ Hà Nội - 1 buổi tối",
    "location": "Dạo phố cổ, thưởng thức phở, bún chả và cà phê trứng",
    "category": "Trải nghiệm địa phương",
    "price": 590000,
    "type": ""
  },
  {
    "id": 8,
    "cover": "/images/vietnam/hoi-an.jpg",
    "name": "Đêm đèn lồng Hội An - 1 buổi tối",
    "location": "Dạo phố cổ, chợ đêm và đi thuyền trên sông Hoài",
    "category": "Trải nghiệm địa phương",
    "price": 490000,
    "type": ""
  },
  {
    "id": 9,
    "cover": "/images/vietnam/da-nang.jpg",
    "name": "Đà Nẵng - Bà Nà Hills - 1 ngày",
    "location": "Cầu Vàng, làng Pháp và cảnh quan núi Bà Nà",
    "category": "Trải nghiệm địa phương",
    "price": 1690000,
    "type": ""
  },
  {
    "id": 10,
    "cover": "/images/vietnam/phu-quoc.jpg",
    "name": "Khám phá đảo Phú Quốc - 1 ngày",
    "location": "Hòn Móng Tay, Hòn Gầm Ghì, Hòn Mây Rút và ngắm san hô",
    "category": "Biển đảo và nghỉ dưỡng",
    "price": 1290000,
    "type": ""
  },
  {
    "id": 11,
    "cover": "/images/vietnam/phu-quoc-hoang-hon.jpg",
    "name": "Nghỉ dưỡng Phú Quốc - 3 ngày 2 đêm",
    "location": "Bãi Sao, thị trấn Hoàng Hôn và chợ đêm Dương Đông",
    "category": "Biển đảo và nghỉ dưỡng",
    "price": 4990000,
    "type": ""
  },
  {
    "id": 12,
    "cover": "/images/vietnam/ha-long.jpg",
    "name": "Du thuyền Hạ Long - 2 ngày 1 đêm",
    "location": "Vịnh Hạ Long, hang Sửng Sốt và đảo Ti Tốp",
    "category": "Biển đảo và nghỉ dưỡng",
    "price": 3190000,
    "type": ""
  }
]
/* AWARDS */
export const awards = [
  {
    icon: <i class='fa-solid fa-trophy'></i>,
    num: "20+",
    name: "Thành tựu",
  },
  {
    icon: <i class='fa-solid fa-briefcase'></i>,
    num: "10 năm",
    name: "Kinh nghiệm",
  },
  {
    icon: <i class='fa-solid fa-lightbulb'></i>,
    num: "1000+",
    name: "Ý tưởng hành trình",
  },
  {
    icon: <i class='fa-solid fa-heart'></i>,
    num: "24 giờ",
    name: "Hỗ trợ khách hàng",
  },
]

/* LOCATIONS */
export const location = [
  {
    "id": 1,
    "name": "Hà Nội",
    "places": "Hồ Hoàn Kiếm,",
    "places2": "phố cổ Hà Nội",
    "cover": "/images/vietnam/ha-noi.jpg"
  },
  {
    "id": 2,
    "name": "Hạ Long",
    "places": "Du thuyền trên vịnh,",
    "places2": "hang Sửng Sốt",
    "cover": "/images/vietnam/ha-long.jpg"
  },
  {
    "id": 3,
    "name": "Đà Nẵng",
    "places": "Bà Nà Hills,",
    "places2": "Cầu Vàng",
    "cover": "/images/vietnam/da-nang.jpg"
  },
  {
    "id": 4,
    "name": "Hội An",
    "places": "Phố cổ Hội An,",
    "places2": "sông Hoài",
    "cover": "/images/vietnam/hoi-an.jpg"
  },
  {
    "id": 5,
    "name": "Sa Pa",
    "places": "Bản Cát Cát,",
    "places2": "thung lũng Mường Hoa",
    "cover": "/images/vietnam/sa-pa.jpg"
  },
  {
    "id": 6,
    "name": "Phú Quốc",
    "places": "Bãi Sao,",
    "places2": "thị trấn Hoàng Hôn",
    "cover": "/images/vietnam/phu-quoc.jpg"
  }
]

/* TEAM MEMBERS */
export const team = [];

/* PRICING */
export const price = [
  {
    "plan": "Ninh Bình trong ngày",
    "price": 990000,
    "ptext": "Tràng An - Hang Múa | 1 ngày",
    "features": [
      "Xe đưa đón từ Hà Nội",
      "Vé tham quan theo lịch trình",
      "Bữa trưa với đặc sản địa phương",
      "Hướng dẫn viên tiếng Việt"
    ]
  },
  {
    "plan": "Đà Lạt ngàn hoa",
    "price": 2490000,
    "ptext": "Khám phá cao nguyên | 3 ngày 2 đêm",
    "features": [
      "Khách sạn 3 sao, 2 khách/phòng",
      "Các bữa ăn theo chương trình",
      "Xe tham quan tại Đà Lạt",
      "Hướng dẫn viên tiếng Việt"
    ]
  },
  {
    "plan": "Nghỉ dưỡng Phú Quốc",
    "price": 4990000,
    "ptext": "Biển xanh và hoàng hôn | 3 ngày 2 đêm",
    "features": [
      "Khách sạn 4 sao, 2 khách/phòng",
      "Bữa sáng và bữa ăn theo lịch trình",
      "Xe đưa đón và tham quan trên đảo",
      "Hướng dẫn viên tiếng Việt"
    ]
  }
]

/* FOOTER */
export const footer = [
  {
    title: "KHÁM PHÁ",
    text: [{ list: "Trang chủ" }, { list: "Giới thiệu" }, { list: "Dịch vụ" }, { list: "Tour du lịch" }, { list: "Liên hệ" }, { list: "Bài viết" }],
  },
  {
    title: "THÔNG TIN",
    text: [{ list: "Điều hướng" }, { list: "Điểm nổi bật" }, { list: "Điểm đến hấp dẫn" }, { list: "Cảm nhận khách hàng" }, { list: "Video du lịch" }, { list: "Thông tin liên hệ" }],
  },
  {
    title: "VỀ CHÚNG TÔI",
    text: [{ list: "Giới thiệu" }, { list: "Bài viết" }, { list: "Giá tour" }, { list: "Đối tác" }, { list: "Đăng nhập" }, { list: "Cập nhật" }],
  },
]

// Titles for hotel/package groups shown above each row of three cards.
// Provide one title per group (groups are created by slicing `list` into chunks of 3).
export const hotelGroupTitles = [
  "Nature & Adventure",
  "Cultural & Historical",
  "City Experience",
  "Beach & Relaxation",
]