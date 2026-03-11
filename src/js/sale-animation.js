const imgRef = document.querySelector('.js-main-product');

imgRef &&
  imgRef.addEventListener('click', () => {
    imgRef.classList.toggle('rotated');
    setTimeout(() => {
      imgRef.classList.toggle('rotated');
    }, 4000);
  });

// Image swapping functionality
const productImages = document.querySelectorAll('.product-image-item');
const mainProductImage = document.querySelector('.js-main-product');
const mainProductPicture = mainProductImage?.closest('picture');

productImages.forEach((item, index) => {
  item.addEventListener('click', () => {
    const srcImages = item.querySelectorAll('img');
    const srcPicture = item.querySelector('picture');
    
    if (mainProductPicture && srcPicture) {
      // Copy all source elements from thumbnail to main image
      const sources = srcPicture.querySelectorAll('source');
      const mainSources = mainProductPicture.querySelectorAll('source');
      
      mainSources.forEach(source => source.remove());
      sources.forEach(source => {
        const clonedSource = source.cloneNode(true);
        mainProductPicture.insertBefore(clonedSource, mainProductImage);
      });
      
      // Update main image src and alt
      if (srcImages.length > 0) {
        mainProductImage.src = srcImages[0].src;
        mainProductImage.alt = srcImages[0].alt;
      }
    }
    
    // Optional: Add visual feedback (highlight selected thumbnail)
    productImages.forEach(img => img.classList.remove('active'));
    item.classList.add('active');
  });
});

// Set the first image as active by default
if (productImages.length > 0) {
  productImages[0].classList.add('active');
}
