// ===== ملف JavaScript الرئيسي لموقع Gaming PC ASG =====
// ===== إدارة الوظائف الأساسية والتأثيرات =====

// انتظار تحميل DOM بالكامل قبل تنفيذ الكود
document.addEventListener('DOMContentLoaded', function() {
    // ===== نظام التحميل الأولي =====
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingProgress = document.getElementById('loadingProgress');
    let progress = 0;
    
    // محاكاة تقدم التحميل
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 15; // زيادة عشوائية في التقدم
        
        // التأكد من عدم تجاوز 100%
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval); // إيقاف المحاكاة
            
            // إخفاء شاشة التحميل بعد اكتمال التقدم
            setTimeout(() => {
                loadingScreen.style.opacity = '0'; // تأثير التلاشي
                setTimeout(() => {
                    loadingScreen.style.display = 'none'; // إخفاء كامل
                }, 500);
            }, 500);
        }
        
        // تحديث شريط التقدم
        loadingProgress.style.width = progress + '%';
    }, 200);

    // ===== نظام التمرير السلس للروابط =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // منع السلوك الافتراضي
            
            const targetId = this.getAttribute('href');
            
            // تجاهل الروابط الفارغة
            if(targetId === '#') return;
            
            // البحث عن العنصر المستهدف
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                // التمرير السلس إلى العنصر مع تعديل للملاحة
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // تعويض لشريط التنقل
                    behavior: 'smooth' // تأثير سلس
                });
            }
        });
    });

    // ===== تأثير التمرير للشريط العلوي =====
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        
        // إضافة/إزالة الكلاس عند التمرير
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // تحديث الروابط النشطة بناءً على الموقع
        updateActiveNavLink();
    });

    // ===== تحديث الروابط النشطة في شريط التنقل =====
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let currentSection = '';
        
        // تحديد القسم الحالي بناءً على موقع التمرير
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && 
                window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        // تحديث حالة الروابط النشطة
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // ===== نظام القائمة المتنقلة =====
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            // تبديل عرض/إخفاء القائمة
            const isDisplayed = navLinks.style.display === 'flex';
            navLinks.style.display = isDisplayed ? 'none' : 'flex';
            
            // تغيير الأيقونة
            const icon = this.querySelector('i');
            if (icon) {
                icon.className = isDisplayed ? 'fas fa-bars' : 'fas fa-times';
            }
        });
    }

    // إغلاق القائمة عند النقر على رابط (للشاشات الصغيرة)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
                
                // إعادة أيقونة القائمة إلى الحالة الأصلية
                const menuIcon = mobileMenuBtn.querySelector('i');
                if (menuIcon) {
                    menuIcon.className = 'fas fa-bars';
                }
            }
        });
    });

    // ===== نظام التحقق من الصور المفقودة =====
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            // استبدال الصورة المفقودة بصورة بديلة
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWExYTJlIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPsOXPC90ZXh0Pjwvc3ZnPg==';
            this.alt = 'الصورة غير متوفرة';
        });
    });

    // ===== نظام التحميل البطيء للصور =====
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src; // تحميل الصورة الحقيقية
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        // مراقبة الصور ذات السمة data-src
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ===== تأثيرات التمرير للعناصر =====
    if ('IntersectionObserver' in window) {
        const fadeObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1, // تنشيط عند ظهور 10% من العنصر
            rootMargin: '0px 0px -50px 0px' // تعديل منطقة الرؤية
        });

        // إضافة تأثير الظهور للعناصر
        document.querySelectorAll('.feature-card, .product-card').forEach(el => {
            el.classList.add('fade-element'); // كلاس للتحكم بالتحريك
            fadeObserver.observe(el);
        });
    }

    // ===== نظام النقر الخارجي لإغلاق القائمة =====
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && navLinks.style.display === 'flex') {
            // التحقق إذا كان النقر خارج القائمة وزر القائمة
            if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                navLinks.style.display = 'none';
                
                // إعادة أيقونة القائمة
                const menuIcon = mobileMenuBtn.querySelector('i');
                if (menuIcon) {
                    menuIcon.className = 'fas fa-bars';
                }
            }
        }
    });

    // ===== إدارة حالة النمط بناءً على تفضيلات المستخدم =====
    
    // الكشف عن تفضيلات الحركة المحدودة
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--transition-smooth', 'none');
        document.documentElement.style.setProperty('--transition-bounce', 'none');
    }

    // الكشف عن الوضع المظلم
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    // ===== نظام تحديث العنوان عند التمرير =====
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        // تحديث العنوان بناءً على اتجاه التمرير
        if (Math.abs(currentScrollY - lastScrollY) > 50) {
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // التمرير للأسفل - إضافة نص إضافي
                document.title = "⬇️ " + document.title.replace("⬇️ ", "").replace("⬆️ ", "");
            } else if (currentScrollY < lastScrollY && currentScrollY > 100) {
                // التمرير للأعلى - إضافة نص إضافي
                document.title = "⬆️ " + document.title.replace("⬇️ ", "").replace("⬆️ ", "");
            }
            lastScrollY = currentScrollY;
        }
    });

    // ===== نظام الإشعارات الصغيرة =====
    function showNotification(message, type = 'info') {
        // إنصراف عنصر الإشعار
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // إضافة الأنماط إذا لم تكن موجودة
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: var(--gradient-primary);
                    color: var(--primary-dark);
                    padding: 15px 20px;
                    border-radius: var(--radius-md);
                    box-shadow: var(--shadow-medium);
                    z-index: 10001;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    animation: slideIn 0.3s ease;
                }
                .notification-error {
                    background: linear-gradient(135deg, #ff6b6b, #ee5a52);
                }
                .notification-success {
                    background: linear-gradient(135deg, #51cf66, #40c057);
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: inherit;
                    font-size: 1.2rem;
                    cursor: pointer;
                    padding: 0;
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(styles);
        }
        
        // إضافة الإشعار إلى الصفحة
        document.body.appendChild(notification);
        
        // إضافة حدث الإغلاق
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
        
        // إزالة تلقائية بعد 5 ثواني
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // ===== نظام التحكم في الصوت =====
    let isMuted = true; // الصوت مكتوم افتراضيًا
    
    function toggleSound() {
        isMuted = !isMuted;
        // يمكن إضافة أصوات هنا إذا لزم الأمر
        showNotification(isMuted ? '🔇 الصوت مكتوم' : '🔊 الصوت مفعل', 'info');
    }

    // ===== إدارة حالة النماذج =====
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // منع الإرسال الفعلي للتوضيح
            
            // محاكاة إرسال النموذج
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // عرض حالة التحميل
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
            submitBtn.disabled = true;
            
            // محاكاة وقت الإرسال
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                showNotification('تم إرسال طلبك بنجاح!', 'success');
            }, 2000);
        });
    });

    // ===== نظام الإحصائيات البسيط =====
    function trackInteraction(type, element) {
        // يمكن إضافة كود تتبع التفاعلات هنا
        console.log(`تفاعل المستخدم: ${type}`, element);
        
        // مثال: تتبع النقر على الأزرار
        if (type === 'click' && element.classList.contains('btn-primary')) {
            showNotification('شكراً لاهتمامك! سنتواصل معك قريباً', 'success');
        }
    }

    // تتبع النقر على الأزرار المهمة
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('click', function() {
            trackInteraction('click', this);
        });
    });

    // ===== تهيئة جميع الأنظمة =====
    function initializeAllSystems() {
        console.log('✅ تم تهيئة جميع أنظمة الموقع');
        
        // تحديث حالة الروابط النشطة
        updateActiveNavLink();
        
        // إضافة تأثيرات CSS للحركات
        if (!document.querySelector('#animation-styles')) {
            const animationStyles = document.createElement('style');
            animationStyles.id = 'animation-styles';
            animationStyles.textContent = `
                .fade-element {
                    opacity: 0;
                    transform: translateY(30px);
                    transition: all 0.6s ease;
                }
                .fade-in {
                    opacity: 1;
                    transform: translateY(0);
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(animationStyles);
        }
    }

    // تشغيل التهيئة بعد تحميل الصفحة بالكامل
    window.addEventListener('load', initializeAllSystems);

    // ===== التعامل مع أخطاء الصور =====
    window.addEventListener('error', function(e) {
        if (e.target.tagName === 'IMG') {
            console.warn('⚠️ فشل تحميل الصورة:', e.target.src);
            e.target.style.opacity = '0.5'; // تخفيف الصورة المعطوبة
        }
    }, true);

    // ===== نظام النسخ الاحتياطي للبيانات =====
    function backupUserData() {
        // حفظ تفضيلات المستخدم في localStorage
        const userPreferences = {
            lastVisit: new Date().toISOString(),
            scrollPosition: window.scrollY,
            muted: isMuted
        };
        
        try {
            localStorage.setItem('gamingPcAsg_preferences', JSON.stringify(userPreferences));
        } catch (e) {
            console.warn('⚠️ لا يمكن حفظ تفضيلات المستخدم:', e);
        }
    }

    // حفظ البيانات عند مغادرة الصفحة
    window.addEventListener('beforeunload', backupUserData);

    // استعادة التفضيلات عند التحميل
    try {
        const savedPreferences = localStorage.getItem('gamingPcAsg_preferences');
        if (savedPreferences) {
            const preferences = JSON.parse(savedPreferences);
            isMuted = preferences.muted || true;
            
            // استعادة موقع التمرير إذا كان حديثاً
            const lastVisit = new Date(preferences.lastVisit);
            const now = new Date();
            const diffMinutes = (now - lastVisit) / (1000 * 60);
            
            if (diffMinutes < 5) { // خلال 5 دقائق
                window.scrollTo(0, preferences.scrollPosition || 0);
            }
        }
    } catch (e) {
        console.warn('⚠️ لا يمكن تحميل تفضيلات المستخدم:', e);
    }
});

// ===== وظائف مساعدة عامة =====

// وظيفة للتحقق من اتصال الإنترنت
function checkOnlineStatus() {
    if (!navigator.onLine) {
        // عرض رسالة عدم الاتصال
        const offlineMessage = document.createElement('div');
        offlineMessage.className = 'offline-message';
        offlineMessage.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; right: 0; background: #ff6b6b; color: white; padding: 10px; text-align: center; z-index: 10002;">
                <i class="fas fa-wifi"></i> أنت غير متصل بالإنترنت
            </div>
        `;
        document.body.appendChild(offlineMessage);
    }
}

// التحقق من حالة الاتصال
window.addEventListener('online', () => {
    const offlineMessage = document.querySelector('.offline-message');
    if (offlineMessage) {
        offlineMessage.remove();
    }
});

window.addEventListener('offline', checkOnlineStatus);

// التحقق الأولي للاتصال
checkOnlineStatus();

// ===== تصدير الوظائف للاستخدام الخارجي =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification,
        checkOnlineStatus,
        updateActiveNavLink
    };
}