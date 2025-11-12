// ===== ملف العد التنازلي لموقع Gaming PC ASG =====
// ===== إدارة نظام العد التنازلي للعروض والتخفيضات =====

// انتظار تحميل DOM بالكامل قبل تنفيذ كود العد التنازلي
document.addEventListener('DOMContentLoaded', function() {
    // ===== تهيئة النظام الأساسي =====
    initializeCountdownSystem();
    
    // ===== إضافة أنماط CSS المطلوبة =====
    addCountdownStyles();
});

// ===== النظام الرئيسي للعد التنازلي =====
function initializeCountdownSystem() {
    // عناصر DOM للعد التنازلي
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // تاريخ انتهاء العرض (5 أيام من الآن)
    const countdownDate = calculateCountdownDate();
    
    // عناصر التحكم في الصوت
    let soundEnabled = false;
    let lastMinuteWarningPlayed = false;
    
    // التحقق من وجود العناصر المطلوبة
    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        console.error('❌ عناصر العد التنازلي غير موجودة في الصفحة');
        return;
    }
    
    console.log('⏰ بدء العد التنازلي حتى:', countdownDate.toLocaleString('ar-EG'));
    
    // تحديث العد التنازلي فوراً
    updateCountdown();
    
    // تحديث العد التنازلي كل ثانية
    const countdownInterval = setInterval(updateCountdown, 1000);
    
    // ===== الوظيفة الرئيسية لتحديث العد التنازلي =====
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = countdownDate - now;
        
        // التحقق إذا انتهى الوقت
        if (distance < 0) {
            handleCountdownEnd();
            clearInterval(countdownInterval);
            return;
        }
        
        // حساب الوحدات الزمنية
        const timeUnits = calculateTimeUnits(distance);
        
        // تحديث واجهة المستخدم
        updateDisplay(timeUnits);
        
        // التحقق من الإشعارات الخاصة
        checkSpecialNotifications(timeUnits);
        
        // تحديث تأثيرات التقدم
        updateProgressEffects(timeUnits);
    }
    
    // ===== حساب الوحدات الزمنية =====
    function calculateTimeUnits(distance) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        return {
            days,
            hours,
            minutes,
            seconds,
            totalSeconds: distance / 1000,
            isLastHour: hours === 0 && days === 0,
            isLastMinute: minutes === 0 && hours === 0 && days === 0,
            isLast10Minutes: minutes <= 10 && hours === 0 && days === 0
        };
    }
    
    // ===== تحديث العرض =====
    function updateDisplay(timeUnits) {
        const { days, hours, minutes, seconds, isLastHour, isLastMinute } = timeUnits;
        
        // تحديث الأرقام مع إضافة صفر أمام الأرقام المفردة
        daysElement.textContent = days.toString().padStart(2, '0');
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
        
        // إضافة تأثيرات خاصة للوقت المنخفض
        if (isLastHour) {
            addUrgentStyles();
        }
        
        if (isLastMinute) {
            addCriticalStyles();
        }
        
        // تحديث خاصية البيانات للوصولية
        updateAccessibilityAttributes(timeUnits);
    }
    
    // ===== إضافة أنماط الطوارئ =====
    function addUrgentStyles() {
        const countdownItems = document.querySelectorAll('.countdown-item');
        countdownItems.forEach(item => {
            item.style.animation = 'pulse 1s infinite';
            item.style.background = 'rgba(255, 107, 107, 0.3)';
        });
        
        // تشغيل صوت التنبيه إذا كان مفعلاً
        if (soundEnabled && !lastMinuteWarningPlayed) {
            playWarningSound();
            lastMinuteWarningPlayed = true;
        }
    }
    
    // ===== إضافة أنماط حرجة =====
    function addCriticalStyles() {
        const countdownItems = document.querySelectorAll('.countdown-item');
        countdownItems.forEach(item => {
            item.style.animation = 'pulse 0.5s infinite';
            item.style.background = 'rgba(255, 50, 50, 0.5)';
        });
    }
    
    // ===== التعامل مع انتهاء الوقت =====
    function handleCountdownEnd() {
        // تحديث العرض إلى صفر
        daysElement.textContent = '00';
        hoursElement.textContent = '00';
        minutesElement.textContent = '00';
        secondsElement.textContent = '00';
        
        // إضافة أنماط انتهاء الوقت
        const countdownSection = document.querySelector('.counter');
        if (countdownSection) {
            countdownSection.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a52)';
            countdownSection.style.opacity = '0.9';
        }
        
        // تحديث النص
        const counterTitle = document.querySelector('.counter-title');
        const counterSubtitle = document.querySelector('.counter-subtitle');
        
        if (counterTitle) {
            counterTitle.textContent = 'انتهى العرض!';
            counterTitle.style.animation = 'bounce 0.6s';
        }
        
        if (counterSubtitle) {
            counterSubtitle.textContent = 'العرض الخاص قد انتهى، تحقق من عروضنا الجديدة';
        }
        
        // إظهار إشعار انتهاء الوقت
        showExpirationNotification();
        
        // تحديث زر الدعوة للعمل
        updateCtaButton();
        
        // إرسال حدث انتهاء الوقت
        dispatchCountdownEvent('countdownEnd');
        
        console.log('⏰ انتهى العد التنازلي');
    }
    
    // ===== الإشعارات الخاصة =====
    function checkSpecialNotifications(timeUnits) {
        const { days, hours, minutes, totalSeconds } = timeUnits;
        
        // إشعار 24 ساعة متبقية
        if (days === 0 && hours === 24 && minutes === 0) {
            showTimeNotification('24 ساعة متبقية!', 'هناك يوم واحد فقط متبقي على انتهاء العرض');
        }
        
        // إشعار 12 ساعة متبقية
        if (days === 0 && hours === 12 && minutes === 0) {
            showTimeNotification('12 ساعة متبقية!', 'ينتهي العرض خلال 12 ساعة فقط');
        }
        
        // إشعار ساعة واحدة متبقية
        if (days === 0 && hours === 1 && minutes === 0) {
            showTimeNotification('ساعة واحدة متبقية!', 'ينتهي العرض خلال ساعة واحدة فقط - اسرع!');
        }
        
        // إشعار 10 دقائق متبقية
        if (timeUnits.isLast10Minutes && minutes === 10) {
            showTimeNotification('10 دقائق متبقية!', 'آخر فرصة - ينتهي العرض خلال 10 دقائق');
        }
    }
    
    // ===== تأثيرات التقدم =====
    function updateProgressEffects(timeUnits) {
        const { totalSeconds } = timeUnits;
        const totalDuration = 5 * 24 * 60 * 60; // 5 أيام بالثواني
        const progress = 1 - (totalSeconds / totalDuration);
        
        // تحديث شريط التقدم إذا كان موجوداً
        updateProgressBar(progress);
        
        // تحديث لون الخلفية بناءً على التقدم
        updateBackgroundColor(progress);
    }
    
    // ===== تحديث شريط التقدم =====
    function updateProgressBar(progress) {
        let progressBar = document.querySelector('.countdown-progress');
        
        // إنشاء شريط التقدم إذا لم يكن موجوداً
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'countdown-progress';
            progressBar.innerHTML = `
                <div class="progress-bar">
                    <div class="progress-fill"></div>
                </div>
            `;
            document.querySelector('.countdown').appendChild(progressBar);
        }
        
        // تحديث عرض التقدم
        const progressFill = progressBar.querySelector('.progress-fill');
        if (progressFill) {
            progressFill.style.width = `${progress * 100}%`;
            
            // تغيير اللون بناءً على التقدم
            if (progress > 0.8) {
                progressFill.style.background = 'var(--accent-secondary)';
            } else if (progress > 0.5) {
                progressFill.style.background = 'var(--accent-primary)';
            }
        }
    }
    
    // ===== تحديث لون الخلفية =====
    function updateBackgroundColor(progress) {
        const counterSection = document.querySelector('.counter');
        if (!counterSection) return;
        
        // تغيير التدرج اللوني بناءً على التقدم
        if (progress > 0.8) {
            counterSection.style.background = 'linear-gradient(135deg, #ff9a8b, #ff6b6b)';
        } else if (progress > 0.5) {
            counterSection.style.background = 'linear-gradient(135deg, #00f5d4, #00bbf9)';
        }
    }
    
    // ===== تحديث زر الدعوة للعمل =====
    function updateCtaButton() {
        const ctaButton = document.querySelector('.counter .btn');
        if (ctaButton) {
            ctaButton.textContent = 'عرض المنتجات';
            ctaButton.innerHTML = '<i class="fas fa-eye"></i> عرض المنتجات';
            ctaButton.href = '#products';
        }
    }
    
    // ===== تحديث خاصية البيانات للوصولية =====
    function updateAccessibilityAttributes(timeUnits) {
        const { days, hours, minutes, seconds } = timeUnits;
        
        const timeString = `${days} أيام و ${hours} ساعات و ${minutes} دقائق و ${seconds} ثواني`;
        
        // تحديث خاصية aria-label لعناصر العد التنازلي
        const countdownItems = document.querySelectorAll('.countdown-item');
        countdownItems.forEach(item => {
            const label = item.querySelector('.countdown-label').textContent;
            const number = item.querySelector('.countdown-number').textContent;
            item.setAttribute('aria-label', `${number} ${label}`);
        });
        
        // تحديث خاصية aria-live للقسم الرئيسي
        const counterSection = document.querySelector('.counter');
        if (counterSection) {
            counterSection.setAttribute('aria-live', 'polite');
            counterSection.setAttribute('aria-atomic', 'true');
            
            // تحديث النص المخفي للقارئ الشاشة
            let liveRegion = counterSection.querySelector('.sr-only');
            if (!liveRegion) {
                liveRegion = document.createElement('div');
                liveRegion.className = 'sr-only';
                liveRegion.setAttribute('aria-live', 'assertive');
                counterSection.appendChild(liveRegion);
            }
            liveRegion.textContent = `متبقي: ${timeString}`;
        }
    }
    
    // ===== تشغيل صوت التنبيه =====
    function playWarningSound() {
        if (!soundEnabled) return;
        
        try {
            // إنشاء صوت تنبيه باستخدام Web Audio API
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
            
        } catch (error) {
            console.warn('⚠️ لا يمكن تشغيل صوت التنبيه:', error);
        }
    }
    
    // ===== إرجاع تاريخ انتهاء العد التنازلي =====
    function calculateCountdownDate() {
        // محاولة الحصول على التاريخ من localStorage
        const savedDate = localStorage.getItem('countdown_end_date');
        
        if (savedDate) {
            const parsedDate = new Date(savedDate);
            if (parsedDate > new Date()) {
                return parsedDate;
            }
        }
        
        // إنشاء تاريخ جديد (5 أيام من الآن)
        const newDate = new Date();
        newDate.setDate(newDate.getDate() + 5);
        newDate.setHours(23, 59, 59, 999); // نهاية اليوم
        
        // حفظ التاريخ الجديد
        localStorage.setItem('countdown_end_date', newDate.toISOString());
        
        return newDate;
    }
    
    // ===== إعادة تعيين العد التنازلي =====
    function resetCountdown() {
        localStorage.removeItem('countdown_end_date');
        window.location.reload();
    }
    
    // ===== تمديد العد التنازلي =====
    function extendCountdown(additionalDays) {
        const currentDate = new Date(localStorage.getItem('countdown_end_date') || calculateCountdownDate());
        currentDate.setDate(currentDate.getDate() + additionalDays);
        localStorage.setItem('countdown_end_date', currentDate.toISOString());
        
        showTimeNotification('تم تمديد العرض!', `تم تمديد العرض ${additionalDays} أيام إضافية`);
    }
    
    // ===== إضافة أزرار التحكم للمطورين =====
    if (window.location.hash === '#debug') {
        addDebugControls();
    }
    
    // ===== إرجاع الوظائف العامة =====
    return {
        resetCountdown,
        extendCountdown,
        enableSound: () => soundEnabled = true,
        disableSound: () => soundEnabled = false
    };
}

// ===== عرض إشعار الوقت =====
function showTimeNotification(title, message) {
    // استخدام نظام الإشعارات من main.js إذا كان متاحاً
    if (window.showNotification) {
        window.showNotification(`${title} - ${message}`, 'info');
    } else {
        // إنشاء إشعار بسيط
        console.log(`⏰ ${title}: ${message}`);
    }
    
    // إرسال حدث الإشعار
    dispatchCountdownEvent('countdownNotification', { title, message });
}

// ===== عرض إشعار انتهاء الوقت =====
function showExpirationNotification() {
    if (window.showNotification) {
        window.showNotification('انتهى العرض الخاص! تحقق من عروضنا الجديدة', 'error');
    }
}

// ===== إرسال أحداث العد التنازلي =====
function dispatchCountdownEvent(eventName, detail = {}) {
    const event = new CustomEvent(`countdown:${eventName}`, {
        detail: {
            timestamp: new Date(),
            ...detail
        }
    });
    document.dispatchEvent(event);
}

// ===== إضافة أنماط CSS المطلوبة =====
function addCountdownStyles() {
    if (!document.querySelector('#countdown-styles')) {
        const styleElement = document.createElement('style');
        styleElement.id = 'countdown-styles';
        styleElement.textContent = `
            /* تأثير النبض للوقت المنخفض */
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
            
            /* تأثير الارتداد */
            @keyframes bounce {
                0%, 20%, 53%, 80%, 100% {
                    transform: translate3d(0,0,0);
                }
                40%, 43% {
                    transform: translate3d(0,-30px,0);
                }
                70% {
                    transform: translate3d(0,-15px,0);
                }
                90% {
                    transform: translate3d(0,-4px,0);
                }
            }
            
            /* شريط التقدم */
            .countdown-progress {
                width: 100%;
                max-width: 400px;
                margin: 20px auto;
            }
            
            .progress-bar {
                width: 100%;
                height: 6px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 3px;
                overflow: hidden;
            }
            
            .progress-fill {
                height: 100%;
                background: var(--accent-primary);
                border-radius: 3px;
                transition: width 1s ease, background 0.3s ease;
                width: 0%;
            }
            
            /* تحسينات للشاشات الصغيرة */
            @media (max-width: 768px) {
                .countdown-item {
                    min-width: 60px !important;
                    padding: 15px 10px !important;
                }
                
                .countdown-number {
                    font-size: 1.5rem !important;
                }
                
                .countdown-label {
                    font-size: 0.7rem !important;
                }
            }
            
            @media (max-width: 480px) {
                .countdown {
                    gap: 5px !important;
                }
                
                .countdown-item {
                    min-width: 50px !important;
                    padding: 12px 8px !important;
                }
                
                .countdown-number {
                    font-size: 1.3rem !important;
                }
            }
            
            /* تحسينات للوصولية */
            .sr-only {
                position: absolute;
                width: 1px;
                height: 1px;
                padding: 0;
                margin: -1px;
                overflow: hidden;
                clip: rect(0, 0, 0, 0);
                white-space: nowrap;
                border: 0;
            }
            
            /* تأثيرات التركيز */
            .countdown-item:focus {
                outline: 2px solid var(--accent-primary);
                outline-offset: 2px;
            }
            
            /* أزرار التصحيح */
            .debug-controls {
                position: fixed;
                bottom: 20px;
                left: 20px;
                background: rgba(0, 0, 0, 0.8);
                padding: 10px;
                border-radius: 8px;
                z-index: 1000;
            }
            
            .debug-btn {
                background: #333;
                color: white;
                border: none;
                padding: 5px 10px;
                margin: 2px;
                border-radius: 4px;
                cursor: pointer;
                font-size: 12px;
            }
            
            .debug-btn:hover {
                background: #555;
            }
        `;
        document.head.appendChild(styleElement);
    }
}

// ===== إضافة أزرار التحكم للمطورين =====
function addDebugControls() {
    const debugDiv = document.createElement('div');
    debugDiv.className = 'debug-controls';
    debugDiv.innerHTML = `
        <strong>تحكم بالعد التنازلي:</strong>
        <br>
        <button class="debug-btn" onclick="countdownSystem.resetCountdown()">إعادة تعيين</button>
        <button class="debug-btn" onclick="countdownSystem.extendCountdown(1)">تمديد يوم</button>
        <button class="debug-btn" onclick="countdownSystem.enableSound()">تفعيل الصوت</button>
        <button class="debug-btn" onclick="countdownSystem.disableSound()">إيقاف الصوت</button>
    `;
    document.body.appendChild(debugDiv);
}

// ===== تهيئة النظام عند تحميل الصفحة =====
let countdownSystem;

window.addEventListener('load', function() {
    countdownSystem = initializeCountdownSystem();
    
    // جعل النظام متاحاً globally للتصحيح
    window.countdownSystem = countdownSystem;
    
    // الاستماع لأحداث العد التنازلي
    document.addEventListener('countdown:countdownEnd', function(e) {
        console.log('🎉 انتهى العد التنازلي:', e.detail);
    });
    
    document.addEventListener('countdown:countdownNotification', function(e) {
        console.log('💡 إشعار العد التنازلي:', e.detail);
    });
    
    console.log('⏰ نظام العد التنازلي جاهز للتشغيل');
});

// ===== التعامل مع إعادة التحميل =====
window.addEventListener('beforeunload', function() {
    // حفظ حالة الصوت إذا لزم الأمر
    if (countdownSystem) {
        localStorage.setItem('countdown_sound_enabled', countdownSystem.soundEnabled);
    }
});

// ===== تصدير الوظائف للاستخدام الخارجي =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeCountdownSystem,
        showTimeNotification,
        showExpirationNotification
    };
}