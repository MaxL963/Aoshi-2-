(function(){
  const path = (window.SiteUtils && window.SiteUtils.path) ? window.SiteUtils.path : (value => value);
  const variantPrices = [
    { key: 'small', label: 'เล็ก', price: 48 },
    { key: 'medium', label: 'กลาง', price: 68 },
    { key: 'large', label: 'ใหญ่', price: 88 }
  ];

  window.PRODUCTS = [
    {
      id: 1,
      name: 'น้ำจิ้มย่างเกาหลี',
      category: 'ปิ้งย่าง',
      tags: ['ขายดี', 'ปิ้งย่าง'],
      images: [
        path('assests/images/Product-Images/1.webp'),
        path('assests/images/Product-Images/Product1.jpg')
      ],
      priceRange: '฿48 - ฿88',
      desc: 'น้ำจิ้มย่างเกาหลีรสเข้มข้น กลมกล่อม หอมงาและพริก เหมาะกับหมูย่าง กระทะร้อน และเมนูปิ้งย่างทุกสไตล์',
      highlights: ['สูตรเข้มข้นแบบโฮมเมด', 'เหมาะกับเมนูปิ้งย่าง', 'มีให้เลือก 3 ขนาด'],
      info: 'ผลิตจากวัตถุดิบที่คัดสรรอย่างพิถีพิถัน ให้รสชาติกลมกล่อมแบบไทยประยุกต์ พร้อมใช้ทั้งจิ้มและหมัก'
    },
    {
      id: 2,
      name: 'น้ำจิ้มสุกี้',
      category: 'สุกี้',
      tags: ['สูตรดั้งเดิม', 'ครัวบ้าน'],
      images: [
        path('assests/images/Product-Images/2.webp'),
        path('assests/images/Product-Images/Product2.jpg'),
      ],
      priceRange: '฿48 - ฿88',
      desc: 'น้ำจิ้มสุกี้สูตรดั้งเดิม รสชาติคุ้นเคย หอมเต้าหู้ยี้ เผ็ดนุ่มกำลังดี เหมาะกับสุกี้ ชาบู และอาหารลวกจิ้ม',
      highlights: ['รสชาติแบบต้นตำรับ', 'หอมเต้าหู้ยี้และพริกสด', 'ใช้งานง่ายทั้งครัวบ้านและร้านอาหาร'],
      info: 'เป็นสูตรที่ต่อยอดมาจากจุดเริ่มต้นของแบรนด์ ให้รสชาติครบสมดุลทั้งเค็ม หวาน เปรี้ยว และเผ็ด'
    },
    {
      id: 3,
      name: 'น้ำจิ้มเย็นตาโฟ',
      category: 'ซอสพิเศษ',
      tags: ['รสจัดจ้าน', 'ซอสพิเศษ'],
      images: [
        path('assests/images/Product-Images/3.webp'),
        path('assests/images/Product-Images/Product3.jpg'),
      ],
      priceRange: '฿48 - ฿88',
      desc: 'ซอสเย็นตาโฟรสจัดจ้าน สีสวย กลิ่นหอมเฉพาะตัว ช่วยยกระดับก๋วยเตี๋ยวและเมนูของทอดให้โดดเด่น',
      highlights: ['สีสวยน่ารับประทาน', 'รสเข้มข้นแบบไทยแท้', 'เหมาะกับเย็นตาโฟและของทอด'],
      info: 'เหมาะสำหรับผู้ที่ต้องการรสชาติชัดเจนและภาพลักษณ์สินค้าที่ดูทันสมัยบนชั้นวาง'
    },
    {
      id: 4,
      name: 'น้ำจิ้มแจ่วฮ้อน',
      category: 'จิ้มแซ่บ',
      tags: ['แซ่บ', 'จุ่มฮอตพอต'],
      images: [
        path('assests/images/Product-Images/4.webp'),
        path('assests/images/Product-Images/Product4.webp'),
      ],
      priceRange: '฿48 - ฿88',
      desc: 'น้ำจิ้มแจ่วฮ้อนรสแซ่บ กลิ่นข้าวคั่วชัด เปรี้ยวเค็มหวานครบ เหมาะกับจุ่ม เนื้อย่าง และเมนูอีสาน',
      highlights: ['กลิ่นข้าวคั่วชัด', 'รสแซ่บสไตล์อีสาน', 'เหมาะกับจุ่มและย่าง'],
      info: 'ออกแบบรสชาติให้เข้ากับทั้งผู้บริโภคทั่วไปและร้านอาหารที่ต้องการซอสพร้อมใช้'
    },
    {
      id: 5,
      name: 'น้ำจิ้มสุกี้ สูตรกวางตุ้ง',
      category: 'สุกี้',
      tags: ['สูตรกวางตุ้ง', 'พรีเมียม'],
      images: [
        path('assests/images/Product-Images/5.webp'),
        path('assests/images/Product-Images/Product5.jpg'),
      ],
      priceRange: '฿48 - ฿88',
      desc: 'น้ำจิ้มสุกี้สูตรกวางตุ้งเนื้อสัมผัสเข้มข้น รสละมุนขึ้น เหมาะกับผู้ที่ชอบรสสุกี้แบบนุ่มลึกและกลมกล่อม',
      highlights: ['สูตรกวางตุ้งรสนุ่มลึก', 'เหมาะกับสุกี้และชาบู', 'พรีเมียมสำหรับทุกมื้อ'],
      info: 'เป็นอีกทางเลือกของผู้ที่มองหาน้ำจิ้มสุกี้ที่มีเอกลักษณ์เฉพาะและคงมาตรฐานการผลิตอย่างสม่ำเสมอ'
    }
  ];

  window.PRODUCT_VARIANTS = variantPrices;
  window.PRODUCT_FILTERS = ['ทั้งหมด', ...new Set(window.PRODUCTS.map((product) => product.category))];
})();
