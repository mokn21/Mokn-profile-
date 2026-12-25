// تهيئة الموقع عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", function() {
    initializeWebsite();
});

// تهيئة جميع وظائف الموقع
function initializeWebsite() {
    initializeLinks();
    initializeGoldenSnitch();
    initializeHouseButtons();
    initializeHousePointsSystem();
    createMagicalEffects();
    createFloatingCandles();
    createMagicalDust();
    initializeWand();
}

// تهيئة الروابط
function initializeLinks() {
    const linkItems = document.querySelectorAll(".link-item");
    
    linkItems.forEach(link => {
        link.addEventListener("click", function() {
            // تأثير النقر
            this.style.animation = "linkClick 0.3s ease";
            
            setTimeout(() => {
                this.style.animation = "";
            }, 300);
            
            // معالجة الروابط
            const linkText = this.querySelector(".link-text").textContent;
            handleLinkClick(linkText);
        });
        
        // تأثير التمرير
        link.addEventListener("mouseenter", function() {
            this.style.transform = "translateY(-5px) scale(1.02)";
        });
        
        link.addEventListener("mouseleave", function() {
            this.style.transform = "translateY(0) scale(1)";
        });
    });
}

// معالجة النقر على الروابط
function handleLinkClick(linkText) {
    switch(linkText) {
        case "TikTok":
            window.open("https://www.tiktok.com/@..mokn", "_blank");
            break;
        case "Instagram":
            window.open("https://www.instagram.com/moknn12", "_blank");
            break;
        case "Discord":
            // إظهار نافذة النسخ أولاً
            showDiscordCopyConfirmation("Mokn12");
            break;
        case "Sony":
            // فقط طلب إذن النسخ بدون فتح رابط
            showCopyConfirmation("Moay-12", "Sony");
            break;
        case "ORION TASK":
            window.open("https://orion-task.mokn.space", "_blank", "noopener,noreferrer");
            break;
    }
}

// إظهار نافذة تأكيد النسخ لـ Discord
function showDiscordCopyConfirmation(text) {
    const confirmation = document.createElement("div");
    confirmation.className = "copy-confirmation";
    confirmation.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        border: 3px solid #8B4513;
        border-radius: 20px;
        padding: 30px;
        text-align: center;
        z-index: 10000;
        box-shadow: 0 0 50px rgba(139, 69, 19, 0.5);
        animation: popupAppear 0.3s ease-out forwards;
        max-width: 400px;
        width: 90%;
    `;
    
    confirmation.innerHTML = `
        <h3 style=\"color: #8B4513; font-family: 'Cinzel', serif; font-size: 1.3rem; margin-bottom: 15px; text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);\">
            Discord - نسخ اسم المستخدم
        </h3>
        <p style=\"color: #e6e6e6; font-size: 1rem; margin-bottom: 20px; line-height: 1.5;\">
            هل تريد نسخ اسم المستخدم؟<br>
            <strong style=\"color: #8B4513; font-size: 1.1rem;\">${text}</strong>
        </p>
        <div style=\"display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;\">
            <button onclick=\"confirmDiscordCopy('${text}')\" style=\"
                background: linear-gradient(45deg, #8B4513, #A0522D);
                border: none;
                padding: 12px 24px;
                border-radius: 25px;
                color: white;
                font-weight: bold;
                cursor: pointer;
                transition: transform 0.3s ease;
                font-size: 1rem;
            \">نعم، انسخ وانتقل</button>
            <button onclick=\"openDiscordOnly()\" style=\"
                background: linear-gradient(45deg, #5865F2, #7289DA);
                border: none;
                padding: 12px 24px;
                border-radius: 25px;
                color: white;
                font-weight: bold;
                cursor: pointer;
                transition: transform 0.3s ease;
                font-size: 1rem;
            \">فتح فقط</button>
            <button onclick=\"cancelCopy()\" style=\"
                background: linear-gradient(45deg, #666, #888);
                border: none;
                padding: 12px 24px;
                border-radius: 25px;
                color: white;
                font-weight: bold;
                cursor: pointer;
                transition: transform 0.3s ease;
                font-size: 1rem;
            \">إلغاء</button>
        </div>
    `;
    
    document.body.appendChild(confirmation);
    createConfirmationEffects();
}

// تأكيد نسخ Discord وفتح الرابط
function confirmDiscordCopy(text) {
    navigator.clipboard.writeText(text).then(() => {
        showCopyNotification(text, "Discord");
        window.open("https://discord.com/users/Mokn12", "_blank");
        cancelCopy();
    }).catch(() => {
        alert(`اسم المستخدم: ${text}`);
        window.open("https://discord.com/users/Mokn12", "_blank");
        cancelCopy();
    });
}

// فتح Discord فقط بدون نسخ
function openDiscordOnly() {
    window.open("https://discord.com/users/Mokn12", "_blank");
    cancelCopy();
}

// إظهار نافذة تأكيد النسخ
function showCopyConfirmation(text, platform) {
    const confirmation = document.createElement("div");
    confirmation.className = "copy-confirmation";
    confirmation.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        border: 3px solid #ffd700;
        border-radius: 20px;
        padding: 30px;
        text-align: center;
        z-index: 10000;
        box-shadow: 0 0 50px rgba(255, 215, 0, 0.5);
        animation: popupAppear 0.3s ease-out forwards;
        max-width: 400px;
        width: 90%;
    `;
    
    confirmation.innerHTML = `
        <h3 style=\"color: #ffd700; font-family: 'Cinzel', serif; font-size: 1.3rem; margin-bottom: 15px; text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);\">
            نسخ اسم المستخدم
        </h3>
        <p style=\"color: #e6e6e6; font-size: 1rem; margin-bottom: 20px; line-height: 1.5;\">
            هل تريد نسخ اسم المستخدم لـ ${platform}؟<br>
            <strong style=\"color: #ffd700; font-size: 1.1rem;\">${text}</strong>
        </p>
        <div style=\"display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;\">
            <button onclick=\"confirmCopy('${text}', '${platform}')\" style=\"
                background: linear-gradient(45deg, #ffd700, #ffaa00);
                border: none;
                padding: 12px 24px;
                border-radius: 25px;
                color: #1a1a2e;
                font-weight: bold;
                cursor: pointer;
                transition: transform 0.3s ease;
                font-size: 1rem;
            \">نعم، انسخ</button>
            <button onclick=\"cancelCopy()\" style=\"
                background: linear-gradient(45deg, #666, #888);
                border: none;
                padding: 12px 24px;
                border-radius: 25px;
                color: white;
                font-weight: bold;
                cursor: pointer;
                transition: transform 0.3s ease;
                font-size: 1rem;
            \">إلغاء</button>
        </div>
    `;
    
    document.body.appendChild(confirmation);
    
    // إضافة تأثيرات سحرية حول النافذة
    createConfirmationEffects();
}

// تأكيد النسخ
function confirmCopy(text, platform) {
    navigator.clipboard.writeText(text).then(() => {
        showCopyNotification(text, platform);
        cancelCopy();
    }).catch(() => {
        // في حالة فشل النسخ
        alert(`اسم المستخدم: ${text}`);
        cancelCopy();
    });
}

// إلغاء النسخ
function cancelCopy() {
    const confirmation = document.querySelector(".copy-confirmation");
    if (confirmation) {
        confirmation.style.animation = "popupDisappear 0.3s ease-in forwards";
        setTimeout(() => {
            confirmation.remove();
        }, 300);
    }
}

// إظهار رسالة النسخ الناجح
function showCopyNotification(text, platform) {
    const notification = document.createElement("div");
    notification.className = "copy-notification";
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ffd700, #ffaa00);
        color: #1a1a2e;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: bold;
        z-index: 10000;
        animation: slideIn 0.5s ease-out;
        box-shadow: 0 5px 15px rgba(255, 215, 0, 0.3);
        max-width: 300px;
        text-align: center;
    `;
    notification.textContent = `تم نسخ ${platform}: ${text}`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = "slideOut 0.5s ease-in forwards";
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// تهيئة كرة السنيتش
function initializeGoldenSnitch() {
    const snitch = document.getElementById("goldenSnitch");
    if (snitch.classList.contains("initialized")) return;
    snitch.classList.add("initialized");
    snitch.snitchCaught = false;

    snitch.addEventListener("click", function() {
        if (!this.snitchCaught) {
            this.snitchCaught = true;
            this.style.animationPlayState = "paused";
            this.style.transition = "transform 0.5s ease-out, opacity 0.5s ease-out";
            this.style.transform = "scale(2) rotate(360deg)";
            this.style.opacity = "0";
            
            setTimeout(() => {
                this.style.display = "none";
                showSnitchPopup();
            }, 500);
        }
    });

    createSnitchTrail();
}

// إنشاء تأثير الخط الذهبي خلف السنيتش
function createSnitchTrail() {
    const snitch = document.getElementById("goldenSnitch");
    
    setInterval(() => {
        if (snitch.style.display !== "none") {
            const rect = snitch.getBoundingClientRect();
            const trail = document.createElement("div");
            trail.className = "snitch-trail";
            trail.style.left = (rect.left + rect.width / 2) + "px";
            trail.style.top = (rect.top + rect.height / 2) + "px";
            
            document.body.appendChild(trail);
            
            setTimeout(() => {
                trail.remove();
            }, 3000);
        }
    }, 400);
}

// إظهار نافذة السنيتش المنبثقة
function showSnitchPopup() {
    const popup = document.createElement("div");
    popup.className = "snitch-popup";
    
    let houseName = localStorage.getItem("selectedHouse");
    if (!houseName) {
        houseName = "جريفندور"; // الافتراضي إذا لم يتم الفرز
    }

    // إضافة 150 نقطة للبيت
    addHousePoints(150, "الإمساك بالسنيتش الذهبية!");

    popup.innerHTML = `
        <h3>🎉 تهانينا!</h3>
        <p>لقد أمسكت بي وفزت في المباراة!</p>
        <p>ولقد حصلت على 150 نقطة لمنزل ${houseName}!</p>
        <button onclick=\"closeSnitchPopup()\">رائع!</button>
    `;
    
    document.body.appendChild(popup);
    
    // إضافة تأثيرات احتفالية
    createCelebrationEffects();
}

// إغلاق نافذة السنيتش
function closeSnitchPopup() {
    const popup = document.querySelector(".snitch-popup");
    if (popup) {
        popup.style.animation = "popupDisappear 0.5s ease-in forwards";
        setTimeout(() => {
            popup.remove();
            // إعادة إظهار السنيتش بعد 50 ثانية
            setTimeout(() => {
                resetGoldenSnitch();
            }, 50000);
        }, 500);
    }
}

// إعادة تعيين كرة السنيتش
function resetGoldenSnitch() {
    const snitch = document.getElementById("goldenSnitch");
    if (!snitch) return;
    
    // إعادة تعيين الحالة
    snitch.style.display = "block";
    snitch.style.opacity = "1";
    snitch.style.transform = "scale(1) rotate(0deg)";
    snitch.style.animationPlayState = "running";
    snitch.style.transition = "transform 0.3s ease";
    
    // إعادة تعيين متغير الإمساك
    snitch.snitchCaught = false;
}

// إنشاء التأثيرات السحرية
function createMagicalEffects() {
    // تأثيرات التعويذات
    setInterval(() => {
        createSpellEffect();
    }, 8000);
    
    // تأثيرات الجسيمات
    setInterval(() => {
        createMagicalParticle();
    }, 3000);
}

// إنشاء تأثير تعويذة
function createSpellEffect() {
    const spellContainer = document.querySelector(".spell-effects");
    const spell = document.createElement("div");
    spell.style.cssText = `
        position: absolute;
        width: 3px;
        height: 3px;
        background: radial-gradient(circle, #ff6b6b 0%, #4ecdc4 50%, #45b7d1 100%);
        border-radius: 50%;
        left: ${Math.random() * window.innerWidth}px;
        top: ${Math.random() * window.innerHeight}px;
        animation: spellTrail 4s ease-out forwards;
        pointer-events: none;
    `;
    
    spellContainer.appendChild(spell);
    
    setTimeout(() => {
        spell.remove();
    }, 4000);
}

// إنشاء جسيم سحري
function createMagicalParticle() {
    const particle = document.createElement("div");
    particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: radial-gradient(circle, #ffd700 0%, transparent 70%);
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: particleFloat 6s ease-out forwards;
        pointer-events: none;
        z-index: 5;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 6000);
}

// إنشاء الشموع العائمة
function createFloatingCandles() {
    // الشموع موجودة في HTML، فقط نضيف تأثيرات إضافية
    const candles = document.querySelectorAll(".candle");
    candles.forEach((candle, index) => {
        setInterval(() => {
            // تأثير وميض اللهب
            const flame = candle.querySelector("::before");
            candle.style.filter = `brightness(${0.8 + Math.random() * 0.4})`;
        }, 1000 + index * 200);
    });
}

// إنشاء الغبار السحري
function createMagicalDust() {
    const dustContainer = document.querySelector(".magical-dust");
    
    setInterval(() => {
        const dustParticle = document.createElement("div");
        dustParticle.className = "dust-particle";
        dustParticle.style.left = Math.random() * 100 + "%";
        dustParticle.style.animationDuration = (Math.random() * 10 + 10) + "s";
        dustParticle.style.animationDelay = Math.random() * 2 + "s";
        
        dustContainer.appendChild(dustParticle);
        
        setTimeout(() => {
            dustParticle.remove();
        }, 15000);
    }, 2000);
}

// تأثيرات الاحتفال
function createCelebrationEffects() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createConfetti();
        }, i * 100);
    }
}

// إنشاء قصاصات الاحتفال
function createConfetti() {
    const confetti = document.createElement("div");
    confetti.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: ${getRandomColor()};
        top: -10px;
        left: ${Math.random() * 100}%;
        animation: confettiFall 3s linear forwards;
        z-index: 10001;
        border-radius: 50%;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
        confetti.remove();
    }, 3000);
}

// تأثيرات حول نافذة التأكيد
function createConfirmationEffects() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createSparkle();
        }, i * 200);
    }
}

// إنشاء شرارة
function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, #ffd700 0%, transparent 100%);
        border-radius: 50%;
        left: ${40 + Math.random() * 20}%;
        top: ${40 + Math.random() * 20}%;
        animation: sparkleEffect 2s ease-out forwards;
        z-index: 9999;
        pointer-events: none;
    `;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 2000);
}

// الحصول على لون عشوائي
function getRandomColor() {
    const colors = ["#ffd700", "#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#feca57"];
    return colors[Math.floor(Math.random() * colors.length)];
}

// تهيئة العصا السحرية
function initializeWand() {
    const wand = document.querySelector(".magic-wand");
    const wandImage = wand.querySelector(".wand-image");

    wand.addEventListener("click", function() {
        // تحريك العصا بلطف (4 درجات فقط)
        wandImage.style.animation = "subtleWandCast 0.6s ease-in-out";

        // إلقاء التعويذة
        setTimeout(() => {
            castSpellOnName();
        }, 300);

        // إعادة تعيين العصا بعد الانتهاء
        setTimeout(() => {
            wandImage.style.animation = "";
        }, 600);
    });
}

// إلقاء التعويذة على الاسم
function castSpellOnName() {
    const wand = document.querySelector(".magic-wand");
    const profileName = document.querySelector(".profile-name");
    const spellEffect = document.createElement("div");
    spellEffect.className = "spell-effect";

    const wandRect = wand.getBoundingClientRect();
    const nameRect = profileName.getBoundingClientRect();

    // Start position: wand's tip (adjusting for wand orientation)
    const startX = wandRect.left + wandRect.width * 0.8; // Assuming tip is at 80% of wand width
    const startY = wandRect.top + wandRect.height / 2;

    // End position: center of the name
    const endX = nameRect.left + nameRect.width / 2;
    const endY = nameRect.top + nameRect.height / 2;

    spellEffect.style.left = `${startX}px`;
    spellEffect.style.top = `${startY}px`;

    document.body.appendChild(spellEffect);

    // Animate the spell effect
    spellEffect.style.setProperty('--end-x', `${endX - startX}px`);
    spellEffect.style.setProperty('--end-y', `${endY - startY}px`);
    spellEffect.style.animation = "travelToName 1s ease-out forwards";

    // Remove spell effect and trigger name animation
    setTimeout(() => {
        spellEffect.remove();
        profileName.classList.add("magical-glow");
        // Remove the glow after some time
        setTimeout(() => {
            profileName.classList.remove("magical-glow");
        }, 3000);

        // Add spell trail effect
        const spellTrail = document.createElement("div");
        spellTrail.className = "spell-trail";
        spellTrail.style.left = `${nameRect.left + nameRect.width / 2}px`;
        spellTrail.style.top = `${nameRect.top + nameRect.height / 2}px`;
        document.body.appendChild(spellTrail);

        setTimeout(() => {
            spellTrail.remove();
        }, 1000);
    }, 1000);
}

// تهيئة أزرار البيوت
function initializeHouseButtons() {
    const houseButtons = document.querySelectorAll(".house-btn");
    houseButtons.forEach(button => {
        button.addEventListener("click", function() {
            const house = this.textContent.trim();
            showHouseInfo(house);
        });
    });
}

// إظهار معلومات البيت
function showHouseInfo(house) {
    const houseInfo = {
        "جريفندور": {
            crest: "gryffindor_crest.png",
            description: "بيت الشجاعة والجرأة والفروسية. تأسس على يد جودريك جريفندور في القرن العاشر الميلادي.",
            history: "يُعرف جريفندور بأنه بيت الأبطال والمحاربين الشجعان. يقع برج جريفندور في الجهة الشمالية من قلعة هوجوارتس، ويتميز بألوانه الأحمر والذهبي.",
            famousMembers: "هاري بوتر، هيرمايوني جرانجر، رون ويزلي، ألبوس دمبلدور، مينيرفا ماكجونجال، جيمس وليلي بوتر، سيريوس بلاك، نيفيل لونجبوتوم",
            traits: "الشجاعة، الجرأة، الفروسية، العدالة، القيادة، الإقدام في وجه الخطر",
            animal: "الأسد",
            element: "النار",
            founder: "جودريك جريفندور",
            color: "#740001"
        },
        "سليذرين": {
            crest: "slytherin_crest.png",
            description: "بيت الطموح والمكر والقيادة. تأسس على يد سالازار سليذرين، أحد مؤسسي هوجوارتس الأربعة.",
            history: "يقع زنزانة سليذرين تحت البحيرة السوداء، مما يعطيها جواً غامضاً ومثيراً. يُعرف البيت بإنتاج السحرة الأقوياء والقادة المؤثرين.",
            famousMembers: "توم ريدل (فولدمورت)، سيفيروس سناب، دراكو مالفوي، لوسيوس مالفوي، بيلاتريكس ليسترانج، هوراس سلوجهورن، ريجولوس بلاك",
            traits: "الطموح، المكر، القيادة، الذكاء، الحيلة، الولاء للأصدقاء، السعي للعظمة",
            animal: "الثعبان",
            element: "الماء",
            founder: "سالازار سليذرين",
            color: "#1a472a"
        },
        "رافنكلو": {
            crest: "ravenclaw_crest.png",
            description: "بيت الذكاء والإبداع والحكمة. تأسس على يد روينا رافنكلو، التي كانت تُعرف بذكائها الاستثنائي.",
            history: "يقع برج رافنكلو في الجهة الغربية من هوجوارتس، ويتميز بإطلالته الرائعة على الجبال المحيطة. يُعرف البيت بمكتبته الواسعة وحب أعضائه للتعلم.",
            famousMembers: "لونا لوفجود، تشو تشانغ، جيلديروي لوكهارت، فيليوس فليتويك، روينا رافنكلو، جارك أوليفاندر، كويرينوس كويريل",
            traits: "الذكاء، الحكمة، الإبداع، حب التعلم، الفضول، التفكير النقدي، الأصالة",
            animal: "النسر",
            element: "الهواء",
            founder: "روينا رافنكلو",
            color: "#0e1a40"
        },
        "هافلباف": {
            crest: "hufflepuff_crest.png",
            description: "بيت الولاء والعمل الجاد والعدل. تأسس على يد هيلجا هافلباف، التي آمنت بأن كل ساحر يستحق التعليم.",
            history: "يقع مسكن هافلباف بالقرب من المطابخ، مما يجعله أكثر البيوت دفئاً وراحة. يُعرف أعضاء هافلباف بلطفهم وترحيبهم بالجميع.",
            famousMembers: "سيدريك ديجوري، نيوت سكاماندر، بوميونا سبراوت، هيلجا هافلباف، حنا أبوت، إرني ماكميلان، جاستن فينش-فليتشلي",
            traits: "الولاء، العمل الجاد، العدل، الصبر، اللطف، التفاني، الصداقة الحقيقية",
            animal: "الغرير",
            element: "الأرض",
            founder: "هيلجا هافلباف",
            color: "#ecb939"
        }
    };

    const info = houseInfo[house];
    const modal = document.createElement("div");
    modal.className = "house-modal";
    modal.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        border: 3px solid ${info.color};
        border-radius: 20px;
        padding: 30px;
        text-align: center;
        z-index: 10000;
        box-shadow: 0 0 50px ${info.color};
        animation: popupAppear 0.3s ease-out forwards;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
    `;

    modal.innerHTML = `
        <img src="${info.crest}" alt="${house}" style="width: 80px; height: 80px; margin-bottom: 15px; filter: drop-shadow(0 0 15px ${info.color});">
        <h3 style="color: ${info.color}; font-family: 'Cinzel', serif; font-size: 1.5rem; margin-bottom: 15px;">${house}</h3>
        
        <div style="text-align: right; margin-bottom: 15px;">
            <h4 style="color: ${info.color}; font-size: 1.1rem; margin-bottom: 8px;">📜 نبذة تاريخية:</h4>
            <p style="color: #e6e6e6; font-size: 0.9rem; line-height: 1.4; margin-bottom: 10px;">${info.history}</p>
        </div>
        
        <div style="text-align: right; margin-bottom: 15px;">
            <h4 style="color: ${info.color}; font-size: 1.1rem; margin-bottom: 8px;">⭐ الشخصيات المشهورة:</h4>
            <p style="color: #e6e6e6; font-size: 0.9rem; line-height: 1.4; margin-bottom: 10px;">${info.famousMembers}</p>
        </div>
        
        <div style="text-align: right; margin-bottom: 15px;">
            <h4 style="color: ${info.color}; font-size: 1.1rem; margin-bottom: 8px;">🏆 الصفات المميزة:</h4>
            <p style="color: #e6e6e6; font-size: 0.9rem; line-height: 1.4; margin-bottom: 10px;">${info.traits}</p>
        </div>
        
        <div style="display: flex; justify-content: space-around; margin-bottom: 20px; flex-wrap: wrap;">
            <div style="text-align: center; margin: 5px;">
                <span style="color: ${info.color}; font-weight: bold;">🦁 الحيوان:</span><br>
                <span style="color: #e6e6e6; font-size: 0.9rem;">${info.animal}</span>
            </div>
            <div style="text-align: center; margin: 5px;">
                <span style="color: ${info.color}; font-weight: bold;">🔥 العنصر:</span><br>
                <span style="color: #e6e6e6; font-size: 0.9rem;">${info.element}</span>
            </div>
            <div style="text-align: center; margin: 5px;">
                <span style="color: ${info.color}; font-weight: bold;">👤 المؤسس:</span><br>
                <span style="color: #e6e6e6; font-size: 0.9rem;">${info.founder}</span>
            </div>
        </div>
        
        <button onclick="closeModal()" style="
            background: linear-gradient(45deg, ${info.color}, ${adjustColor(info.color, 40)});
            border: none;
            padding: 12px 24px;
            border-radius: 25px;
            color: white;
            font-weight: bold;
            cursor: pointer;
            transition: transform 0.3s ease;
            font-size: 1rem;
        ">إغلاق</button>
    `;

    document.body.appendChild(modal);
}

// إغلاق النافذة المنبثقة
function closeModal() {
    const modal = document.querySelector(".house-modal");
    if (modal) {
        modal.style.animation = "popupDisappear 0.3s ease-in forwards";
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// تعديل لون
function adjustColor(color, amount) {
    return '#' + color.replace(/^#/, '').replace(/../g, color => ('0'+Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2));
}

// اختبار قبعة الفرز
function startSortingQuiz() {
    const questions = [
        { question: "ما هي أكثر صفة تقدرها في نفسك؟", answers: ["الشجاعة", "الطموح", "الذكاء", "الولاء"] },
        { question: "ما هو حيوانك المفضل؟", answers: ["الأسد", "الثعبان", "النسر", "الغرير"] },
        { question: "ما هو هدفك الأسمى في الحياة؟", answers: ["حماية الأبرياء", "تحقيق القوة", "اكتساب المعرفة", "بناء علاقات قوية"] },
        { question: "كيف تتعامل مع التحديات؟", answers: ["أواجهها مباشرة", "أبحث عن طرق ذكية للتغلب عليها", "أحللها بعناية", "أطلب المساعدة من الأصدقاء"] }
    ];

    let currentQuestionIndex = 0;
    const houseScores = { "جريفندور": 0, "سليذرين": 0, "رافنكلو": 0, "هافلباف": 0 };

    function showQuestion() {
        const quizModal = document.createElement("div");
        quizModal.className = "quiz-modal";
        quizModal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            border: 3px solid #8B4513;
            border-radius: 20px;
            padding: 30px;
            text-align: center;
            z-index: 10000;
            box-shadow: 0 0 50px rgba(139, 69, 19, 0.5);
            animation: popupAppear 0.3s ease-out forwards;
            max-width: 500px;
            width: 90%;
        `;

        const question = questions[currentQuestionIndex];
        let answersHtml = "";
        question.answers.forEach((answer, index) => {
            answersHtml += `<button onclick=\"selectAnswer(${index})\" style=\"display: block; width: 100%; margin-bottom: 10px; padding: 15px; background: #333; border: 1px solid #8B4513; color: white; border-radius: 10px; cursor: pointer;\">${answer}</button>`;
        });

        quizModal.innerHTML = `
            <h3 style=\"color: #8B4513; font-family: 'Cinzel', serif; font-size: 1.5rem; margin-bottom: 20px;\">${question.question}</h3>
            ${answersHtml}
        `;

        document.body.appendChild(quizModal);
    }

    window.selectAnswer = function(answerIndex) {
        switch (currentQuestionIndex) {
            case 0:
                if (answerIndex === 0) houseScores["جريفندور"]++;
                if (answerIndex === 1) houseScores["سليذرين"]++;
                if (answerIndex === 2) houseScores["رافنكلو"]++;
                if (answerIndex === 3) houseScores["هافلباف"]++;
                break;
            case 1:
                if (answerIndex === 0) houseScores["جريفندور"]++;
                if (answerIndex === 1) houseScores["سليذرين"]++;
                if (answerIndex === 2) houseScores["رافنكلو"]++;
                if (answerIndex === 3) houseScores["هافلباف"]++;
                break;
            case 2:
                if (answerIndex === 0) houseScores["جريفندور"]++;
                if (answerIndex === 1) houseScores["سليذرين"]++;
                if (answerIndex === 2) houseScores["رافنكلو"]++;
                if (answerIndex === 3) houseScores["هافلباف"]++;
                break;
            case 3:
                if (answerIndex === 0) houseScores["جريفندور"]++;
                if (answerIndex === 1) houseScores["سليذرين"]++;
                if (answerIndex === 2) houseScores["رافنكلو"]++;
                if (answerIndex === 3) houseScores["هافلباف"]++;
                break;
        }

        const quizModal = document.querySelector(".quiz-modal");
        quizModal.remove();

        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            let sortedHouse = "";
            let maxScore = -1;
            for (const house in houseScores) {
                if (houseScores[house] > maxScore) {
                    maxScore = houseScores[house];
                    sortedHouse = house;
                }
            }
            localStorage.setItem("selectedHouse", sortedHouse);
            updateHousePointsDisplay(sortedHouse, 0);
            showHouseInfo(sortedHouse);
        }
    }

    showQuestion();
}



// نظام نقاط البيوت
function initializeHousePointsSystem() {
    // تحميل البيت والنقاط المحفوظة
    const savedHouse = localStorage.getItem("selectedHouse");
    const savedPoints = localStorage.getItem("housePoints") || 0;
    
    if (savedHouse) {
        updateHousePointsDisplay(savedHouse, parseInt(savedPoints));
    }
}

// تحديث عرض نقاط البيت
function updateHousePointsDisplay(houseName, points) {
    const display = document.getElementById("housePointsDisplay");
    const houseCrest = document.getElementById("currentHouseCrest");
    const houseNameSpan = document.getElementById("currentHouseName");
    const pointsSpan = document.getElementById("currentPoints");
    
    // معلومات البيوت
    const houseInfo = {
        "جريفندور": { crest: "gryffindor_crest.png", color: "#740001" },
        "سليذرين": { crest: "slytherin_crest.png", color: "#1a472a" },
        "رافنكلو": { crest: "ravenclaw_crest.png", color: "#0e1a40" },
        "هافلباف": { crest: "hufflepuff_crest.png", color: "#ecb939" }
    };
    
    if (houseInfo[houseName]) {
        houseCrest.src = houseInfo[houseName].crest;
        houseNameSpan.textContent = houseName;
        houseNameSpan.style.color = houseInfo[houseName].color;
        pointsSpan.textContent = points;
        display.style.display = "flex";
        
        // حفظ النقاط
        localStorage.setItem("housePoints", points.toString());
    }
}

// إضافة نقاط للبيت
function addHousePoints(points, reason = "") {
    const savedHouse = localStorage.getItem("selectedHouse");
    if (!savedHouse) return;
    
    const currentPoints = parseInt(localStorage.getItem("housePoints") || 0);
    const newPoints = currentPoints + points;
    
    updateHousePointsDisplay(savedHouse, newPoints);
    
    // تأثير بصري لإضافة النقاط
    showPointsAnimation(points, reason);
}

// عرض تأثير إضافة النقاط
function showPointsAnimation(points, reason) {
    const animation = document.createElement("div");
    animation.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: #ffd700;
        font-size: 2rem;
        font-weight: bold;
        text-shadow: 0 0 10px rgba(255, 215, 0, 0.8);
        z-index: 10001;
        pointer-events: none;
        animation: pointsPopup 2s ease-out forwards;
    `;
    
    animation.textContent = `+${points} نقطة!`;
    if (reason) {
        animation.innerHTML += `<br><span style="font-size: 1rem; color: #e6e6e6;">${reason}</span>`;
    }
    
    document.body.appendChild(animation);
    
    setTimeout(() => {
        animation.remove();
    }, 2000);
}

// تحديث اختبار قبعة الفرز لإضافة النقاط
function updateSortingResult(houseName) {
    localStorage.setItem("selectedHouse", houseName);
    updateHousePointsDisplay(houseName, 0);
    showHouseInfo(houseName);
}

