document.addEventListener("DOMContentLoaded", function () {
        // انتخاب عناصر اصلی
        const categoryList = document.querySelector(".category-list");
        const megaMenu = document.querySelector(".mega-menu-wrapper");
        const menuItems = document.querySelectorAll(".menu-item");
        const contentPanes = document.querySelectorAll(".content-pane");

        // تابع برای نمایش مگا منو
        function showMegaMenu() {
          megaMenu.classList.add("show");
        }

        // تابع برای مخفی کردن مگا منو
        function hideMegaMenu() {
          megaMenu.classList.remove("show");
        }

        // تابع برای فعال کردن محتوای مربوطه
        function activateContent(contentId) {
          // حذف کلاس active از همه پنل‌ها
          contentPanes.forEach((pane) => {
            pane.classList.remove("active");
          });

          // اضافه کردن کلاس active به پنل‌های مربوطه
          // توجه: ممکن است چندین پنل با id یکسان وجود داشته باشد
          const targetPanes = document.querySelectorAll(`#${contentId}`);
          targetPanes.forEach((pane) => {
            pane.classList.add("active");
          });
        }

        // مدیریت hover روی category-list
        categoryList.addEventListener("mouseenter", function () {
          showMegaMenu();
        });

        categoryList.addEventListener("mouseleave", function (e) {
          // بررسی اگر ماوس به مگا منو رفته باشد
          if (!megaMenu.contains(e.relatedTarget)) {
            setTimeout(() => {
              if (!megaMenu.matches(":hover")) {
                hideMegaMenu();
              }
            }, 100);
          }
        });

        // مدیریت hover روی مگا منو
        megaMenu.addEventListener("mouseenter", function () {
          showMegaMenu();
        });

        megaMenu.addEventListener("mouseleave", function (e) {
          // بررسی اگر ماوس به category-list رفته باشد
          if (!categoryList.contains(e.relatedTarget)) {
            setTimeout(() => {
              if (!categoryList.matches(":hover")) {
                hideMegaMenu();
              }
            }, 100);
          }
        });

        // مدیریت hover روی آیتم‌های منو
        menuItems.forEach((item) => {
          item.addEventListener("mouseenter", function () {
            // حذف کلاس active از همه آیتم‌ها
            menuItems.forEach((i) => {
              i.classList.remove("active");
            });

            // اضافه کردن کلاس active به آیتم فعلی
            this.classList.add("active");

            // فعال کردن محتوای مربوطه
            const contentId = this.getAttribute("data-content");
            if (contentId) {
              activateContent(contentId);
            }
          });
        });

        // تنظیم حالت اولیه
        // فعال کردن اولین آیتم منو
        const firstMenuItem = document.querySelector(".menu-item");
        if (firstMenuItem) {
          firstMenuItem.classList.add("active");
          const firstContentId = firstMenuItem.getAttribute("data-content");
          if (firstContentId) {
            activateContent(firstContentId);
          }
        }
      });