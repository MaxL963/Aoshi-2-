(function(){
  function persistVariant(productId, price){
    try{
      localStorage.setItem('aoshi_variant_' + productId, String(price));
    }catch(e){}
  }

  function getPersistedVariant(productId){
    try{
      return localStorage.getItem('aoshi_variant_' + productId) || null;
    }catch(e){
      return null;
    }
  }

  function formatPrice(amount){
    return '฿' + String(amount);
  }

  window.SiteFilter = { persistVariant, getPersistedVariant, formatPrice };
})();
