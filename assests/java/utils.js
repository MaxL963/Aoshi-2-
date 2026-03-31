(function(){
  const base = location.pathname.includes('/pages/') ? '../' : '';

  const componentFallbacks = {
    'components/nav.html': `
<header class="site-nav">
  <div class="nav-container">
    <a href="{{base}}index.html" class="brand" aria-label="Aoshi home">
      <img src="{{base}}assests/images/Banner/Logo.png" alt="Aoshi" class="logo" width="52" height="52" loading="lazy">
    </a>

    <button class="hamburger" type="button" aria-label="เปิดเมนู" aria-expanded="false" aria-controls="main-menu">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <div class="nav-primary">
      <nav class="main-menu" id="main-menu">
        <a href="{{base}}pages/product-list.html">สินค้า</a>
        <a href="{{base}}pages/about.html">เกี่ยวกับเรา</a>
        <a href="{{base}}pages/contact.html">ติดต่อเรา</a>
      </nav>

      <label class="nav-search" for="nav-search-input">
        <input id="nav-search-input" type="search" placeholder="ค้นหาสินค้า">
      </label>
    </div>

    <div class="socials">
      <a href="https://www.facebook.com/aoshisukiyaki" target="_blank" rel="noopener" aria-label="Facebook">
        <img src="{{base}}assests/images/Social-Logo/Facebook.webp" alt="Facebook" width="28" height="28" loading="lazy">
      </a>
      <a href="https://s.shopee.co.th/6fapMcsdRn" target="_blank" rel="noopener" aria-label="Shopee">
        <img src="{{base}}assests/images/Social-Logo/Shopee.png" alt="Shopee" width="28" height="28" loading="lazy">
      </a>
      <a href="https://www.lazada.co.th/shop/aoshi-sauce/?spm=a2o4m.pdp_revamp.seller.1.5afa21c3e1Vw9t&itemId=4971784937&channelSource=pdp" target="_blank" rel="noopener" aria-label="Lazada">
        <img src="{{base}}assests/images/Social-Logo/Lazada.webp" alt="Lazada" width="28" height="28" loading="lazy">
      </a>
      <div class="line-id" aria-label="LINE ID">
        <img src="{{base}}assests/images/Social-Logo/LINE.png" alt="LINE" width="28" height="28" loading="lazy">
        <span>LINE ID : aoshi2456.sauce</span>
      </div>
    </div>
  </div>
</header>`,
    'components/hero-banner.html': `
<section class="hero reveal">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="hero-overlay"></div>
  <div class="hero-content">
    <img src="{{base}}assests/images/Banner/Logo.png" alt="Aoshi" class="hero-logo" width="96" height="96" loading="lazy">
    <p class="hero-kicker">Aoshi Thai Chili Sauce</p>
    <h1 class="hero-title">รสชาติไทยแท้ในลุคพรีเมียมที่ทันสมัย</h1>
    <p class="hero-sub">จากสูตรโฮมเมดที่พัฒนาต่อเนื่อง สู่แบรนด์น้ำจิ้มไทยโทนแดงที่โดดเด่นทั้งบนชั้นวางและบนโต๊ะอาหาร</p>
    <a class="btn btn-red hero-cta" href="{{base}}pages/product-list.html">ดูสินค้า</a>
  </div>
</section>`,
    'components/footer.html': `
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-column">
      <img src="{{base}}assests/images/Banner/Logo.png" alt="Aoshi" class="footer-logo" width="52" height="52" loading="lazy">
      <h3>ห้างหุ้นส่วนจำกัด เอโอชิ2456</h3>
      <p>น้ำจิ้มและซอสไทยคุณภาพพรีเมียม จากสูตรดั้งเดิมที่พัฒนาต่อเนื่องเพื่อรสชาติที่เข้มข้นและใช้งานได้จริงในทุกครัว</p>
    </div>

    <div class="footer-column">
      <h4>ติดต่อบริษัท</h4>
      <p>สำนักงานใหญ่ 480 ซอยพระรามที่ 2 ซอย 76 แขวงแสมดำ เขตบางขุนเทียน กรุงเทพฯ 10150</p>
      <p>เลขประจำตัวผู้เสียภาษีอากร 0103559002302</p>
      <p>โทร. 095-632-4632</p>
      <p>LINE ID : aoshi2456.sauce</p>
    </div>

    <div class="footer-column">
      <h4>ช่องทางการจัดจำหน่าย</h4>
      <div class="footer-links">
        <a href="https://www.facebook.com/aoshisukiyaki" target="_blank" rel="noopener">Facebook</a>
        <a href="https://s.shopee.co.th/6fapMcsdRn" target="_blank" rel="noopener">Shopee</a>
        <a href="https://www.lazada.co.th/shop/aoshi-sauce/?spm=a2o4m.pdp_revamp.seller.1.5afa21c3e1Vw9t&itemId=4971784937&channelSource=pdp" target="_blank" rel="noopener">Lazada</a>
        <a href="{{base}}pages/contact.html">ร้านค้าท้องถิ่น</a>
      </div>
    </div>
  </div>
  <div class="copyright">© <span id="year"></span> Aoshi. All rights reserved.</div>
</footer>`,
    'components/modal.html': `
<div class="image-modal" id="image-modal" hidden>
  <button class="image-modal-close" type="button" aria-label="ปิดรูปภาพ">×</button>
  <div class="image-modal-backdrop" data-close-modal="true"></div>
  <figure class="image-modal-content">
    <img id="image-modal-img" src="" alt="Full product image">
  </figure>
</div>`
  };

  async function loadHTML(selector, path){
    const el = document.querySelector(selector);
    if(!el) return;

    try{
      const res = await fetch(base + path);
      if(!res.ok) throw new Error('Fetch failed');
      const html = await res.text();
      el.innerHTML = html.replaceAll('{{base}}', base);
      return;
    }catch(e){
      const fallback = componentFallbacks[path];
      if(fallback){
        el.innerHTML = fallback.replaceAll('{{base}}', base);
      }else{
        console.warn('loadHTML', e);
      }
    }
  }

  function param(name){
    const url = new URL(location.href);
    return url.searchParams.get(name);
  }

  function path(value){
    return base + value.replace(/^\.\//, '');
  }

  window.SiteUtils = { base, loadHTML, param, path };
})();
