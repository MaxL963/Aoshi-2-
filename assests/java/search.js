(function(){
	function searchProducts(query, products){
		if(!query) return products.slice();
		const q = query.trim().toLowerCase();
		return products.filter(p=> p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
	}

	function filterProducts(products, category){
		if(!category || category === 'ทั้งหมด') return products.slice();
		return products.filter(product => product.category === category);
	}

	window.SiteSearch = { searchProducts, filterProducts };
})();

