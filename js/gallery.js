// ===== ملف معرض الصور لموقع Gaming PC ASG =====
// ===== إدارة معارض الصور للمنتجات والمعرض المكبر =====

// انتظار تحميل DOM بالكامل قبل تنفيذ كود المعرض
document.addEventListener('DOMContentLoaded', function() {
    // ===== تهيئة معارض الصور للمنتجات =====
    initializeProductGalleries();
    
    // ===== تهيئة المعرض المكبر =====
    initializeModalGallery();
    
    // ===== إضافة أنماط CSS المطلوبة للمعرض =====
    addGalleryStyles();
});

// ===== نظام معارض المنتجات =====
function initializeProductGalleries() {
    const productCards = document.querySelectorAll('.product-card');
    
    // تهيئة معرض لكل بطاقة منتج
    productCards.forEach(card => {
        const galleryData = createProductGallery(card);
        setupGalleryInteractions(galleryData);
    });
    
    console.log(`✅ تم تهيئة ${productCards.length} معرض منتج`);
}

// إنشاء معرض منتج فردي
function createProductGallery(productCard) {
    const images = productCard.querySelectorAll('.product-image');
    const dots = productCard.querySelectorAll('.gallery-dot');
    const prevBtn = productCard.querySelector('.gallery-prev');
    const nextBtn = productCard.querySelector('.gallery-next');
    
    let currentIndex = 0;
    let autoSlideInterval;
    let isAutoSliding = true;
    
    return {
        productCard,
        images,
        dots,
        prevBtn,
        nextBtn,
        currentIndex,
        autoSlideInterval,
        isAutoSliding
    };
}

// إعداد تفاعلات المعرض
function setupGalleryInteractions(gallery) {
    const { images, dots, prevBtn, nextBtn } = gallery;
    
    // عرض الصورة بناءً على الفهرس
    function showImage(index) {
        // التأكد من أن الفهرس ضمن النطاق الصحيح
        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;
        
        // إخفاء جميع الصور
        images.forEach(img => {
            img.classList.remove('active');
            img.style.opacity = '0';
        });
        
        // إخفاء جميع النقاط
        dots.forEach(dot => dot.classList.remove('active'));
        
        // إظهار الصورة والنقطة المحددة
        setTimeout(() => {
            images[index].classList.add('active');
            images[index].style.opacity = '1';
        }, 50);
        
        dots[index].classList.add('active');
        gallery.currentIndex = index;
    }
    
    // التنقل بالنقاط
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            resetAutoSlide(gallery);
            showImage(index);
        });
        
        // إضافة تأثير hover للنقاط
        dot.addEventListener('mouseenter', () => {
            if (!dot.classList.contains('active')) {
                dot.style.transform = 'scale(1.1)';
            }
        });
        
        dot.addEventListener('mouseleave', () => {
            if (!dot.classList.contains('active')) {
                dot.style.transform = 'scale(1)';
            }
        });
    });
    
    // الأزرار السابقة والتالية
    prevBtn.addEventListener('click', () => {
        resetAutoSlide(gallery);
        showImage(gallery.currentIndex - 1);
    });
    
    nextBtn.addEventListener('click', () => {
        resetAutoSlide(gallery);
        showImage(gallery.currentIndex + 1);
    });
    
    // التنقل بالسلويدر التلقائي
    function startAutoSlide() {
        if (gallery.isAutoSliding) {
            gallery.autoSlideInterval = setInterval(() => {
                showImage(gallery.currentIndex + 1);
            }, 4000); // تغيير الصورة كل 4 ثواني
        }
    }
    
    // إعادة تعيين السلويدر التلقائي
    function resetAutoSlide() {
        clearInterval(gallery.autoSlideInterval);
        startAutoSlide();
    }
    
    // إيقاف السلويدر التلقائي عند التفاعل
    function pauseAutoSlide() {
        gallery.isAutoSliding = false;
        clearInterval(gallery.autoSlideInterval);
    }
    
    function resumeAutoSlide() {
        gallery.isAutoSliding = true;
        startAutoSlide();
    }
    
    // إدارة السلويدر التلقائي عند التمرير
    gallery.productCard.addEventListener('mouseenter', pauseAutoSlide);
    gallery.productCard.addEventListener('mouseleave', resumeAutoSlide);
    gallery.productCard.addEventListener('touchstart', pauseAutoSlide);
    gallery.productCard.addEventListener('touchend', resumeAutoSlide);
    
    // التنقل بالسحب للشاشات التي تدعم اللمس
    setupSwipeGestures(gallery);
    
    // التنقل بلوحة المفاتيح
    setupKeyboardNavigation(gallery);
    
    // بدء السلويدر التلقائي
    startAutoSlide();
    
    // التأكد من أن الصورة الأولى مرئية
    showImage(0);
}

// ===== إيماءات السحب للشاشات التي تدعم اللمس =====
function setupSwipeGestures(gallery) {
    let startX = 0;
    let endX = 0;
    
    gallery.productCard.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    gallery.productCard.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50; // الحد الأدنى للمسافة للسحب
        
        if (startX - endX > swipeThreshold) {
            // سحب لليسار - الصورة التالية
            gallery.nextBtn.click();
        } else if (endX - startX > swipeThreshold) {
            // سحب لليمين - الصورة السابقة
            gallery.prevBtn.click();
        }
    }
}

// ===== التنقل بلوحة المفاتيح =====
function setupKeyboardNavigation(gallery) {
    document.addEventListener('keydown', (e) => {
        // التنقل فقط إذا كان المعرض مرئياً في الشاشة
        const rect = gallery.productCard.getBoundingClientRect();
        const isVisible = (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
        
        if (isVisible) {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    gallery.prevBtn.click();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    gallery.nextBtn.click();
                    break;
                case 'Home':
                    e.preventDefault();
                    showImage(0);
                    break;
                case 'End':
                    e.preventDefault();
                    showImage(gallery.images.length - 1);
                    break;
            }
        }
    });
}

// ===== نظام المعرض المكبر =====
function initializeModalGallery() {
    const modal = document.getElementById('galleryModal');
    const modalImage = document.getElementById('modalImage');
    const modalClose = document.getElementById('modalClose');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');
    
    let currentModalImages = [];
    let currentModalIndex = 0;
    let currentProductCard = null;
    
    // فتح المعرض المكبر عند النقر على صورة منتج
    document.querySelectorAll('.product-image').forEach(img => {
        img.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            openModalGallery(productCard);
        });
        
        // إضافة مؤشر يدوي للإشارة إلى إمكانية النقر
        img.style.cursor = 'zoom-in';
    });
    
    // فتح المعرض المكبر
    function openModalGallery(productCard) {
        const images = Array.from(productCard.querySelectorAll('.product-image'));
        currentModalImages = images.map(img => ({
            src: img.src,
            alt: img.alt
        }));
        
        // الحصول على الفهرس الحالي من المعرض الأصلي
        const activeImage = productCard.querySelector('.product-image.active');
        currentModalIndex = Array.from(images).indexOf(activeImage);
        currentProductCard = productCard;
        
        // عرض الصورة في المعرض المكبر
        showModalImage(currentModalIndex);
        
        // إظهار المعرض
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // منع التمرير خلف المعرض
        
        // تركيز على زر الإغلاق للوصولية
        setTimeout(() => modalClose.focus(), 100);
    }
    
    // عرض صورة في المعرض المكبر
    function showModalImage(index) {
        if (currentModalImages.length === 0) return;
        
        // التأكد من أن الفهرس ضمن النطاق الصحيح
        if (index < 0) index = currentModalImages.length - 1;
        if (index >= currentModalImages.length) index = 0;
        
        currentModalIndex = index;
        
        // تحديث الصورة
        const imageData = currentModalImages[index];
        modalImage.src = imageData.src;
        modalImage.alt = imageData.alt;
        
        // تحديث حالة الأزرار
        updateModalButtons();
        
        // تحديث المعرض الأصلي إذا كان مرئياً
        syncWithOriginalGallery();
    }
    
    // تحديث حالة أزرار التنقل
    function updateModalButtons() {
        // إخفاء الأزرار إذا كانت هناك صورة واحدة فقط
        const shouldHideButtons = currentModalImages.length <= 1;
        modalPrev.style.display = shouldHideButtons ? 'none' : 'flex';
        modalNext.style.display = shouldHideButtons ? 'none' : 'flex';
    }
    
    // مزامنة المعرض المكبر مع المعرض الأصلي
    function syncWithOriginalGallery() {
        if (currentProductCard) {
            const originalImages = currentProductCard.querySelectorAll('.product-image');
            const originalDots = currentProductCard.querySelectorAll('.gallery-dot');
            
            // تحديث الصورة النشطة في المعرض الأصلي
            originalImages.forEach((img, index) => {
                img.classList.toggle('active', index === currentModalIndex);
            });
            
            // تحديث النقاط النشطة في المعرض الأصلي
            originalDots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentModalIndex);
            });
        }
    }
    
    // أحداث أزرار المعرض المكبر
    modalPrev.addEventListener('click', () => {
        showModalImage(currentModalIndex - 1);
    });
    
    modalNext.addEventListener('click', () => {
        showModalImage(currentModalIndex + 1);
    });
    
    modalClose.addEventListener('click', closeModalGallery);
    
    // إغلاق المعرض المكبر
    function closeModalGallery() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // إعادة التمرير
        
        // إعادة التركيز إلى العنصر الذي فتح المعرض
        if (currentProductCard) {
            const activeImage = currentProductCard.querySelector('.product-image.active');
            if (activeImage) {
                setTimeout(() => activeImage.focus(), 100);
            }
        }
    }
    
    // إغلاق المعرض بالضغط على زر Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModalGallery();
        }
        
        // التنقل في المعرض المكبر بلوحة المفاتيح
        if (modal.classList.contains('active')) {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    modalPrev.click();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    modalNext.click();
                    break;
            }
        }
    });
    
    // إغلاق المعرض بالنقر خارج الصورة
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalGallery();
        }
    });
    
    // منع إغلاق المعرض عند النقر على الصورة نفسها
    modalImage.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    
    // تحميل الصورة مسبقاً للصورة التالية
    function preloadNextImage() {
        const nextIndex = (currentModalIndex + 1) % currentModalImages.length;
        const nextImage = new Image();
        nextImage.src = currentModalImages[nextIndex].src;
    }
    
    // بدء التحميل المسبق عند فتح المعرض
    modal.addEventListener('transitionend', function() {
        if (modal.classList.contains('active')) {
            preloadNextImage();
        }
    });
}

// ===== إضافة أنماط CSS المطلوبة للمعرض =====
function addGalleryStyles() {
    if (!document.querySelector('#gallery-styles')) {
        const styleElement = document.createElement('style');
        styleElement.id = 'gallery-styles';
        styleElement.textContent = `
            /* تحسينات الأداء للمعرض */
            .product-image {
                transition: opacity 0.3s ease !important;
            }
            
            /* تأثيرات النقاط */
            .gallery-dot {
                transition: all 0.3s ease;
            }
            
            .gallery-dot:hover {
                background: rgba(255, 255, 255, 0.8) !important;
            }
            
            /* تحسينات المعرض المكبر */
            .gallery-modal {
                transition: opacity 0.3s ease;
            }
            
            .gallery-modal.active {
                animation: fadeIn 0.3s ease;
            }
            
            .modal-content {
                transition: transform 0.3s ease;
            }
            
            .gallery-modal.active .modal-content {
                animation: zoomIn 0.3s ease;
            }
            
            /* تأثيرات التحميل */
            .modal-image {
                transition: opacity 0.3s ease;
            }
            
            .modal-image.loading {
                opacity: 0.5;
            }
            
            /* أنيميشن */
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes zoomIn {
                from { 
                    opacity: 0;
                    transform: scale(0.8);
                }
                to { 
                    opacity: 1;
                    transform: scale(1);
                }
            }
            
            /* تحسينات للشاشات الصغيرة */
            @media (max-width: 768px) {
                .gallery-nav {
                    opacity: 1 !important;
                    background: rgba(0, 0, 0, 0.7) !important;
                }
                
                .modal-nav {
                    width: 40px !important;
                    height: 40px !important;
                    font-size: 1.2rem !important;
                }
            }
            
            /* تحسينات للوصولية */
            .gallery-dot:focus,
            .gallery-nav:focus,
            .modal-nav:focus,
            .modal-close:focus {
                outline: 2px solid var(--accent-primary);
                outline-offset: 2px;
            }
            
            /* حالة التحميل */
            .product-image[data-src] {
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .product-image.loaded {
                opacity: 1;
            }
        `;
        document.head.appendChild(styleElement);
    }
}

// ===== وظائف مساعدة للمعرض =====

// التحقق من اكتمال تحميل الصورة
function checkImageLoad(img) {
    return new Promise((resolve, reject) => {
        if (img.complete) {
            resolve();
        } else {
            img.addEventListener('load', resolve);
            img.addEventListener('error', reject);
        }
    });
}

// تحميل الصور بكسل عالي للشاشات عالية الدقة
function loadHighResImages() {
    const highResImages = document.querySelectorAll('[data-src-high]');
    
    highResImages.forEach(img => {
        if (window.devicePixelRatio > 1) {
            img.src = img.dataset.srcHigh;
        }
    });
}

// تحديث المعارض عند تغيير حجم النافذة
window.addEventListener('resize', function() {
    // إعادة حساب أحجام الصور إذا لزم الأمر
    document.querySelectorAll('.product-gallery').forEach(gallery => {
        const images = gallery.querySelectorAll('.product-image');
        images.forEach(img => {
            img.style.height = ''; // إعادة تعيين الارتفاع
        });
    });
});

// ===== تصدير الوظائف للاستخدام الخارجي =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeProductGalleries,
        initializeModalGallery,
        loadHighResImages
    };
}

// ===== تهيئة إضافية عند تحميل الصفحة بالكامل =====
window.addEventListener('load', function() {
    // تحميل الصور عالية الدقة
    loadHighResImages();
    
    // إضافة تأثيرات تحميل الصور
    document.querySelectorAll('.product-image').forEach(img => {
        checkImageLoad(img)
            .then(() => {
                img.classList.add('loaded');
            })
            .catch(() => {
                console.warn('⚠️ فشل تحميل الصورة:', img.src);
                img.classList.add('error');
            });
    });
    
    console.log('🎨 تم تحميل نظام المعارض بنجاح');
});