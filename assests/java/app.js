(function(){
  let currentSearchQuery = '';

  function getNavSearchValue(){
    const input = document.getElementById('nav-search-input');
    return input ? input.value.trim() : currentSearchQuery;
  }

  function initNavInteractions(){
    const nav = document.querySelector('.site-nav');
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.main-menu');
    const navSearch = document.getElementById('nav-search-input');
    if(!nav) return;

    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if(hamburger && menu){
      hamburger.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        hamburger.classList.toggle('is-open', open);
        hamburger.setAttribute('aria-expanded', String(open));
      });
    }

    if(navSearch){
      navSearch.value = currentSearchQuery;
      navSearch.addEventListener('keydown', (event) => {
        if(event.key !== 'Enter') return;
        const query = navSearch.value.trim();
        currentSearchQuery = query;
        event.preventDefault();
        const target = `${window.SiteUtils.base}pages/product-list.html${query ? `?q=${encodeURIComponent(query)}` : ''}`;
        window.location.href = target;
      });
    }
  }

  function initReveal(){
    const items = document.querySelectorAll('.reveal');
    if(!items.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if(entry.isIntersecting){
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    items.forEach((item) => observer.observe(item));
  }

  function buildTags(tags){
    return (tags || []).map((tag) => `<span class="tag-pill">${tag}</span>`).join('');
  }

  function cardTemplate(product, detailHref){
    return `
      <a class="card-link" href="${detailHref}">
        <div class="media">
          <img src="${product.images[0]}" alt="${product.name}" width="480" height="360" loading="lazy">
        </div>
        <div class="content">
          <h3>${product.name}</h3>
          <p class="category-pill">${product.category}</p>
          <div class="tag-row">${buildTags(product.tags)}</div>
          <p class="price">${product.priceRange}</p>
          <div class="actions">
            <span class="btn btn-red">ดูสินค้า</span>
          </div>
        </div>
      </a>
    `;
  }

  function renderFilterChips(container, activeCategory, onChange){
    if(!container) return;
    container.innerHTML = '';

    (window.PRODUCT_FILTERS || ['ทั้งหมด']).forEach((category) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-chip' + (category === activeCategory ? ' active' : '');
      button.textContent = category;
      button.addEventListener('click', () => onChange(category));
      container.appendChild(button);
    });
  }

  function populateIndex(){
    const featuredEl = document.getElementById('featured-cards');
    const gridEl = document.getElementById('product-grid');
    const emptyState = document.getElementById('home-empty');
    const filtersEl = document.getElementById('home-filters');

    if(featuredEl){
      featuredEl.innerHTML = '';
      PRODUCTS.slice(0, 3).forEach((product) => {
        const card = document.createElement('article');
        card.className = 'card product-card';
        card.innerHTML = cardTemplate(product, `pages/product-detail.html?id=${product.id}`);
        featuredEl.appendChild(card);
      });
    }

    if(gridEl){
      let activeCategory = 'ทั้งหมด';

      const render = () => {
        const searched = window.SiteSearch.searchProducts(getNavSearchValue(), PRODUCTS);
        const filtered = window.SiteSearch.filterProducts(searched, activeCategory);
        gridEl.innerHTML = '';

        filtered.forEach((product) => {
          const card = document.createElement('article');
          card.className = 'card product-card';
          card.innerHTML = cardTemplate(product, `pages/product-detail.html?id=${product.id}`);
          gridEl.appendChild(card);
        });

        if(emptyState) emptyState.hidden = filtered.length > 0;
      };

      const updateCategory = (category) => {
        activeCategory = category;
        renderFilterChips(filtersEl, activeCategory, updateCategory);
        render();
      };

      renderFilterChips(filtersEl, activeCategory, updateCategory);
      render();
    }
  }

  function populateList(){
    const list = document.getElementById('list');
    const emptyState = document.getElementById('list-empty');
    const searchSummary = document.getElementById('list-search-summary');
    const filtersEl = document.getElementById('list-filters');
    if(!list) return;

    let activeCategory = 'ทั้งหมด';

    const render = () => {
      const query = getNavSearchValue();
      const searched = window.SiteSearch.searchProducts(query, PRODUCTS);
      const filtered = window.SiteSearch.filterProducts(searched, activeCategory);
      list.innerHTML = '';

      filtered.forEach((product) => {
        const card = document.createElement('article');
        card.className = 'card list-card';
        card.innerHTML = `
          <a class="card-link" href="product-detail.html?id=${product.id}">
            <div class="list-card-media">
              <img src="${product.images[0]}" alt="${product.name}" class="list-card-img" width="480" height="360" loading="lazy">
            </div>
            <div class="list-card-body">
              <h3>${product.name}</h3>
              <p class="category-pill">${product.category}</p>
              <div class="tag-row">${buildTags(product.tags)}</div>
              <p>${product.desc}</p>
              <p class="list-card-price">${product.priceRange}</p>
              <div class="list-card-actions">
                <span class="btn btn-red">ดูสินค้า</span>
              </div>
            </div>
          </a>
        `;
        list.appendChild(card);
      });

      if(searchSummary){
        if(query && filtered.length > 0){
          searchSummary.hidden = false;
          searchSummary.textContent = `ผลการค้นหา "${query}"`;
        } else {
          searchSummary.hidden = true;
          searchSummary.textContent = '';
        }
      }

      if(emptyState){
        if(filtered.length > 0){
          emptyState.hidden = true;
          emptyState.textContent = '';
        } else if(query){
          emptyState.hidden = false;
          emptyState.textContent = `การค้นหา "${query}" ไม่พบผลลัพธ์`;
          if(searchSummary){
            searchSummary.hidden = true;
            searchSummary.textContent = '';
          }
        } else {
          emptyState.hidden = true;
          emptyState.textContent = '';
        }
      }
    };

    const updateCategory = (category) => {
      activeCategory = category;
      renderFilterChips(filtersEl, activeCategory, updateCategory);
      render();
    };

    renderFilterChips(filtersEl, activeCategory, updateCategory);
    render();
  }

  function openImageModal(src, alt){
    const modal = document.getElementById('image-modal');
    const img = document.getElementById('image-modal-img');
    if(!modal || !img) return;
    img.src = src;
    img.alt = alt || 'Full image';
    modal.hidden = false;
    document.body.classList.add('modal-open');
  }

  function initImageModal(){
    const modal = document.getElementById('image-modal');
    if(!modal) return;

    const close = () => {
      modal.hidden = true;
      document.body.classList.remove('modal-open');
    };

    modal.addEventListener('click', (event) => {
      if(event.target.matches('[data-close-modal="true"], .image-modal-close')){
        close();
      }
    });

    document.addEventListener('keydown', (event) => {
      if(event.key === 'Escape' && !modal.hidden){
        close();
      }
    });
  }

  function buildRelatedProducts(currentProduct){
    const related = PRODUCTS.filter((item) => item.id !== currentProduct.id)
      .sort((a, b) => {
        const sameCategoryA = a.category === currentProduct.category ? 1 : 0;
        const sameCategoryB = b.category === currentProduct.category ? 1 : 0;
        return sameCategoryB - sameCategoryA;
      })
      .slice(0, 3);

    return related.map((product) => `
      <article class="card product-card related-card">
        ${cardTemplate(product, `product-detail.html?id=${product.id}`)}
      </article>
    `).join('');
  }

  function initProductDetail(){
    const root = document.getElementById('product-root');
    if(!root) return;

    const id = Number((window.SiteUtils && window.SiteUtils.param('id')) || 1);
    const product = PRODUCTS.find((item) => item.id === id) || PRODUCTS[0];
    const variants = window.PRODUCT_VARIANTS || [];
    const savedPrice = (window.SiteFilter && window.SiteFilter.getPersistedVariant(product.id)) || String(variants[0].price);

    root.innerHTML = `
      <div class="product-detail">
        <div>
          <div class="gallery-main">
            <button class="image-trigger main-image-trigger" type="button">
              <img id="mainImg" src="${product.images[0]}" alt="${product.name}" class="main-img" width="640" height="640" loading="lazy">
            </button>
          </div>
          <div class="thumbs" id="thumbs"></div>
        </div>
        <div class="detail-panel">
          <h2>${product.name}</h2>
          <p class="detail-price" id="price">${window.SiteFilter.formatPrice(savedPrice)}</p>
          <p class="detail-desc">${product.desc}</p>
          <div>
            <h3>จุดเด่นสินค้า</h3>
            <ul class="detail-highlights">
              ${product.highlights.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </div>
          <div class="tag-row">${buildTags(product.tags)}</div>
          <div class="variant-wrap">
            <h3>ขนาดสินค้า</h3>
            <div class="variant-buttons" id="variants">
              ${variants.map((item) => `<button type="button" class="variant" data-price="${item.price}">${item.label}</button>`).join('')}
            </div>
          </div>
          <div class="product-actions">
            <a class="btn btn-red" href="https://s.shopee.co.th/6fapMcsdRn" target="_blank" rel="noopener">สั่งซื้อผ่าน Shopee</a>
            <a class="btn btn-outline" href="https://www.lazada.co.th/shop/aoshi-sauce/?spm=a2o4m.pdp_revamp.seller.1.5afa21c3e1Vw9t&itemId=4971784937&channelSource=pdp" target="_blank" rel="noopener">สั่งซื้อผ่าน Lazada</a>
            <a class="btn btn-outline" href="contact.html">ติดต่อสั่งซื้อ</a>
          </div>
        </div>
      </div>
      <section class="product-info-section info-panel reveal is-revealed">
        <h3>ข้อมูลสินค้า</h3>
        <p>${product.info}</p>
        <p>ราคาสินค้าแบ่งเป็น 3 ขนาด ได้แก่ เล็ก ฿48, กลาง ฿68 และใหญ่ ฿88 โดยสามารถเลือกขนาดที่ต้องการได้ทันทีด้านบน</p>
      </section>
      <section class="related-products reveal is-revealed">
        <div class="section-header">
          <p class="section-kicker">Related</p>
          <h2 class="section-title">สินค้าใกล้เคียง</h2>
        </div>
        <div class="related-grid">
          ${buildRelatedProducts(product)}
        </div>
      </section>
    `;

    const mainImg = document.getElementById('mainImg');
    const mainTrigger = root.querySelector('.main-image-trigger');
    const thumbs = document.getElementById('thumbs');
    let currentImage = product.images[0];

    if(mainTrigger){
      mainTrigger.addEventListener('click', () => openImageModal(currentImage, product.name));
    }

    product.images.forEach((src, index) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${product.name} ${index + 1}`;
      img.className = 'thumb-img' + (index === 0 ? ' active' : '');
      img.width = 84;
      img.height = 84;
      img.loading = 'lazy';

      const activate = () => {
        currentImage = src;
        mainImg.style.opacity = '0.45';
        requestAnimationFrame(() => {
          mainImg.src = src;
          mainImg.onload = () => { mainImg.style.opacity = '1'; };
        });
        thumbs.querySelectorAll('.thumb-img').forEach((node) => node.classList.remove('active'));
        img.classList.add('active');
      };

      img.addEventListener('mouseenter', () => {
        if(currentImage !== src) activate();
      });

      img.addEventListener('click', () => {
        if(currentImage !== src){
          activate();
        }else{
          openImageModal(src, product.name);
        }
      });

      thumbs.appendChild(img);
    });

    const priceEl = document.getElementById('price');
    const variantButtons = root.querySelectorAll('.variant');
    variantButtons.forEach((button) => {
      if(button.dataset.price === String(savedPrice)) button.classList.add('selected');
      button.addEventListener('click', () => {
        variantButtons.forEach((item) => item.classList.remove('selected'));
        button.classList.add('selected');
        priceEl.textContent = window.SiteFilter.formatPrice(button.dataset.price);
        window.SiteFilter.persistVariant(product.id, button.dataset.price);
      });
    });
  }

  function initBackToTop(){
    const button = document.getElementById('back-to-top');
    if(!button) return;

    const sync = () => {
      button.classList.toggle('is-visible', window.scrollY > 420);
    };

    sync();
    window.addEventListener('scroll', sync, { passive: true });
    button.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initContactActions(){
    const copyButton = document.querySelector('.copy-line-btn');
    if(!copyButton) return;

    copyButton.addEventListener('click', async () => {
      const lineId = copyButton.dataset.lineId || '';
      try{
        await navigator.clipboard.writeText(lineId);
        copyButton.textContent = 'คัดลอกแล้ว';
        window.setTimeout(() => {
          copyButton.textContent = 'คัดลอก LINE ID';
        }, 1800);
      }catch(error){
        copyButton.textContent = 'คัดลอกไม่สำเร็จ';
        window.setTimeout(() => {
          copyButton.textContent = 'คัดลอก LINE ID';
        }, 1800);
      }
    });
  }

  function initFooter(){
    const year = document.getElementById('year');
    if(year) year.textContent = new Date().getFullYear();
  }

  async function init(){
    currentSearchQuery = ((window.SiteUtils && window.SiteUtils.param('q')) || '').trim();

    if(window.SiteUtils && window.SiteUtils.loadHTML){
      await Promise.all([
        window.SiteUtils.loadHTML('#nav-placeholder', 'components/nav.html'),
        window.SiteUtils.loadHTML('#hero-placeholder', 'components/hero-banner.html'),
        window.SiteUtils.loadHTML('#footer-placeholder', 'components/footer.html'),
        window.SiteUtils.loadHTML('#modal-placeholder', 'components/modal.html')
      ]);
    }

    initNavInteractions();
    initReveal();
    initImageModal();
    initFooter();
    initBackToTop();
    initContactActions();
    populateIndex();
    populateList();
    initProductDetail();
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  }else{
    init();
  }
})();
