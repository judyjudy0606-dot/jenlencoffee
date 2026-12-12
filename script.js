(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector("[data-header]");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const progressBar = document.querySelector("[data-progress]");
  const toast = document.querySelector("[data-toast]");
  const toastMessage = document.querySelector("[data-toast-message]");
  let toastTimer = null;

  function setHeaderState() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  }

  function closeMenu(returnFocus = false) {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "開啟導覽選單");
    nav.classList.remove("open");
    header?.classList.remove("menu-active");
    document.body.classList.remove("menu-open");
    if (returnFocus) menuToggle.focus();
  }

  function openMenu() {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "收合導覽選單");
    nav.classList.add("open");
    header?.classList.add("menu-active");
    document.body.classList.add("menu-open");
  }

  function setupNavigation() {
    menuToggle?.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      isOpen ? closeMenu() : openMenu();
    });

    nav?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (nav?.classList.contains("open")) closeMenu(true);
        if (productDialog?.open) closeProductDialog();
      }

      if (event.key === "Tab" && nav?.classList.contains("open")) {
        const focusable = [...nav.querySelectorAll("a, button")];
        if (!focusable.length) return;
        const first = menuToggle;
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (nav?.classList.contains("open") && header && !header.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener("scroll", setHeaderState, { passive: true });
    setHeaderState();
  }

  function setupCopyrightYear() {
    const year = new Date().getFullYear();
    document.querySelectorAll(".footer-bottom").forEach((footer) => {
      const copyright = footer.firstElementChild;
      if (copyright?.textContent.includes("Copyright ©")) {
        copyright.textContent = `Copyright © ${year} ZHEN REN COFFEE`;
      }
    });
  }

  function updateReadingProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = documentHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / documentHeight) * 100)) : 0;
    progressBar.style.width = `${percentage}%`;
  }

  function setupReadingProgress() {
    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    window.addEventListener("resize", updateReadingProgress);
    updateReadingProgress();
  }

  function setupIntroAnimation() {
    const intro = document.querySelector(".intro-timeline");
    if (!intro) return;
    if (reducedMotion.matches) {
      intro.classList.add("is-ready");
      return;
    }
    window.requestAnimationFrame(() => intro.classList.add("is-ready"));
  }

  const products = {
    latte: {
      name: "暖心拿鐵",
      category: "牛奶咖啡",
      price: "NT$130",
      description: "濃縮咖啡融合綿密牛奶，帶來柔和溫暖的口感。",
      image: "images/coffee/latte.jpg",
      alt: "暖心拿鐵示意圖",
      tags: ["奶香", "平衡", "柔順"]
    },
    "classic-americano": {
      name: "經典美式", category: "義式咖啡", price: "NT$110",
      description: "以濃縮咖啡加入熱水，呈現乾淨而純粹的咖啡風味。",
      image: "images/coffee/americano.jpg", alt: "經典美式咖啡示意照片", tags: ["清爽", "堅果", "微苦"]
    },
    espresso: {
      name: "濃縮咖啡", category: "義式咖啡", price: "NT$90",
      description: "短萃取的濃縮精華，帶來集中而飽滿的香氣。",
      image: "images/coffee/coffee.jpg", alt: "濃縮咖啡示意照片", tags: ["濃郁", "焦糖", "醇厚"]
    },
    "caramel-macchiato": {
      name: "焦糖瑪奇朵", category: "牛奶咖啡", price: "NT$150",
      description: "香醇咖啡搭配牛奶與焦糖香氣，甜而不膩。",
      image: "images/coffee/macchiato.jpg", alt: "焦糖瑪奇朵示意照片", tags: ["焦糖", "奶香", "甜感"]
    },
    "estate-pour-over": {
      name: "莊園手沖咖啡", category: "手沖咖啡", price: "NT$160",
      description: "以手沖方式細緻萃取，呈現咖啡豆獨特的產地風味。",
      image: "images/coffee/pour-over.jpg", alt: "莊園手沖咖啡示意照片", tags: ["花香", "果酸", "層次"]
    },
    "flower-cold-brew": {
      name: "花果冷萃", category: "冰飲咖啡", price: "NT$150",
      description: "低溫長時間萃取，口感清爽，帶有自然花果香氣。",
      image: "images/coffee/americano.jpg", alt: "花果冷萃咖啡示意照片", tags: ["清甜", "果香", "滑順"]
    },
    "iced-latte": {
      name: "冰拿鐵", category: "冰飲咖啡", price: "NT$140",
      description: "濃縮咖啡與冰牛奶交融，呈現清涼而平衡的口感。",
      image: "images/coffee/latte.jpg", alt: "冰拿鐵咖啡示意照片", tags: ["奶香", "醇厚", "清爽"]
    },
    "hazelnut-latte": {
      name: "榛果風味拿鐵", category: "牛奶咖啡", price: "NT$150",
      description: "咖啡與柔和榛果香氣融合，帶來溫暖的堅果風味。",
      image: "images/coffee/latte.jpg", alt: "榛果風味拿鐵示意照片", tags: ["榛果", "堅果", "香甜"]
    },
    "dessert-basque": {
      name: "經典巴斯克乳酪蛋糕", category: "蛋糕甜點", price: "NT$140",
      description: "外層微焦，內裡柔滑，散發濃郁乳酪香氣。",
      image: "images/baskcake.jfif", alt: "經典巴斯克乳酪蛋糕照片", tags: ["濃郁", "綿密", "乳香"]
    },
    "dessert-chiffon": {
      name: "伯爵茶戚風蛋糕", category: "蛋糕甜點", price: "NT$130",
      description: "輕柔蓬鬆的蛋糕體，融合淡雅伯爵茶香。",
      image: "images/Chiffon Cake.jfif", alt: "伯爵茶戚風蛋糕照片", tags: ["茶香", "柔軟", "清爽"]
    },
    "dessert-pudding": {
      name: "焦糖布丁", category: "蛋糕甜點", price: "NT$100",
      description: "滑順細緻的布丁搭配微苦焦糖，甜度恰到好處。",
      image: "images/cake.jfif", alt: "焦糖布丁照片", tags: ["滑順", "焦糖", "奶香"]
    },
    "dessert-lemon-tart": {
      name: "手作檸檬塔", category: "蛋糕甜點", price: "NT$120",
      description: "酥脆塔皮搭配清新的檸檬餡，酸甜平衡。",
      image: "images/lemoncake.jfif", alt: "手作檸檬塔照片", tags: ["檸檬", "酸甜", "酥脆"]
    },
    "dessert-cinnamon-roll": {
      name: "肉桂捲", category: "烘焙點心", price: "NT$110",
      description: "層層麵包揉入肉桂香氣，帶有溫暖的烘焙氣息。",
      image: "images/swedish-cinnamon-roll-01.jpg", alt: "肉桂捲照片", tags: ["肉桂", "香甜", "柔軟"]
    },
    "dessert-canele": {
      name: "手作可麗露", category: "烘焙點心", price: "NT$90",
      description: "外層微脆，內裡柔軟，帶有細緻的香草與焦糖香氣。",
      image: "images/colilocake.jfif", alt: "手作可麗露照片", tags: ["焦糖", "香草", "酥脆"]
    },
    "dessert-croissant": {
      name: "香草雞肉可頌", category: "輕食餐點", price: "NT$160",
      description: "酥香可頌夾入香草雞肉與新鮮生菜，口感清爽。",
      image: "images/chickcaso._Toa___", alt: "香草雞肉可頌照片", tags: ["酥香", "清爽", "鹹香"]
    },
    "dessert-yogurt-bowl": {
      name: "季節水果優格碗", category: "季節限定", price: "NT$150",
      description: "搭配當季水果、優格與穀物，呈現清新自然的口感。",
      image: "images/yogocup.jfif", alt: "季節水果優格碗照片", tags: ["水果", "清爽", "酸甜"]
    }
  };

  const productDialog = document.querySelector("[data-product-dialog]");
  let dialogTrigger = null;

  function openProductDialog(productId, trigger) {
    if (!productDialog || !products[productId]) return;
    const product = products[productId];
    dialogTrigger = trigger;
    const title = productDialog.querySelector("[data-dialog-title]");
    const price = productDialog.querySelector("[data-dialog-price]");
    const description = productDialog.querySelector("[data-dialog-description]");
    if (!title || !price || !description) return;
    title.textContent = product.name;
    price.textContent = product.price;
    description.textContent = product.description;
    const category = productDialog.querySelector("[data-dialog-category]");
    if (category) category.textContent = product.category || "今日推薦";
    const tagContainer = productDialog.querySelector("[data-dialog-tags]");
    if (tagContainer) {
      tagContainer.replaceChildren(...(product.tags || []).map((tag) => {
        const element = document.createElement("span");
        element.textContent = tag;
        return element;
      }));
    }
    const image = productDialog.querySelector("[data-dialog-image]");
    if (image) {
      image.dataset.fallbackApplied = "false";
      image.src = product.image;
      image.alt = product.alt;
    }

    if (typeof productDialog.showModal === "function") {
      productDialog.showModal();
      document.body.classList.add("modal-open");
      productDialog.querySelector("[data-dialog-close]")?.focus({ preventScroll: true });
    } else {
      productDialog.setAttribute("open", "");
      document.body.classList.add("modal-open");
    }
  }

  function closeProductDialog() {
    if (!productDialog) return;
    if (typeof productDialog.close === "function" && productDialog.open) {
      productDialog.close();
    } else {
      productDialog.removeAttribute("open");
      document.body.classList.remove("modal-open");
      if (dialogTrigger) dialogTrigger.focus();
    }
  }

  function setupProductModal() {
    document.querySelectorAll(".detail-button").forEach((button) => {
      const product = products[button.dataset.product];
      const card = button.closest(".product-card, .catalog-card");
      if (product && card) {
        const image = card.querySelector("img");
        const category = card.querySelector(".category-label");
        const title = card.querySelector("h3");
        const description = card.querySelector("p");
        const price = card.querySelector(".product-bottom strong, .catalog-card-bottom strong");
        if (image) {
          image.src = product.image;
          image.alt = product.alt;
        }
        if (category && product.category) category.textContent = product.category;
        if (title) title.textContent = product.name;
        if (description) description.textContent = product.description;
        if (price) price.textContent = product.price;
      }
      button.addEventListener("click", () => openProductDialog(button.dataset.product, button));
    });

    productDialog?.querySelector("[data-dialog-close]")?.addEventListener("click", closeProductDialog);
    productDialog?.addEventListener("click", (event) => {
      if (event.target === productDialog) closeProductDialog();
    });
    productDialog?.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      if (dialogTrigger) dialogTrigger.focus();
    });
  }

  function setupCatalogFilters() {
    const filterGroup = document.querySelector("[data-filter-group]");
    const grid = document.querySelector("[data-catalog-grid]");
    if (!filterGroup || !grid) return;
    const cards = [...grid.querySelectorAll(".catalog-card")];
    const status = document.querySelector("[data-filter-status]");
    const emptyState = document.querySelector("[data-catalog-empty]");
    let hideTimers = new Map();

    filterGroup.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;
        filterGroup.querySelectorAll("[data-filter]").forEach((item) => {
          const selected = item === button;
          item.classList.toggle("is-selected", selected);
          item.setAttribute("aria-pressed", String(selected));
        });

        let visibleCount = 0;
        cards.forEach((card) => {
          const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
          window.clearTimeout(hideTimers.get(card));
          card.classList.remove("is-filtering-out");
          if (shouldShow) {
            visibleCount += 1;
            card.hidden = false;
            card.classList.add("is-filtering-in");
            window.requestAnimationFrame(() => card.classList.remove("is-filtering-in"));
          } else if (!card.hidden) {
            card.classList.add("is-filtering-out");
            hideTimers.set(card, window.setTimeout(() => {
              card.hidden = true;
              card.classList.remove("is-filtering-out");
              hideTimers.delete(card);
            }, reducedMotion.matches ? 0 : 180));
          }
        });

        if (emptyState) emptyState.hidden = visibleCount > 0;
        if (status) {
          const categoryLabel = button.textContent.trim();
          status.textContent = selectedFilter === "all"
            ? `顯示全部 ${visibleCount} 款${document.body.classList.contains("dessert-page") ? "甜點與輕食" : "咖啡"}`
            : `${categoryLabel}｜${visibleCount ? `顯示 ${visibleCount} 款商品` : "目前沒有商品"}`;
        }
      });
    });
  }

  function setupPlaceholderLinks() {
    document.querySelectorAll(".nav-placeholder").forEach((button) => {
      button.addEventListener("click", () => {
        const pageName = button.dataset.page || "此頁面";
        if (toastMessage) toastMessage.textContent = `${pageName}頁面正在準備中，敬請期待。`;
        toast?.classList.add("show");
        closeMenu();
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast?.classList.remove("show"), 3200);
      });
    });

    document.querySelectorAll("[data-social]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        if (toastMessage) toastMessage.textContent = "社群連結為示意內容，正式連結可於此處替換。";
        toast?.classList.add("show");
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast?.classList.remove("show"), 3200);
      });
    });
  }

  function setupRevealAnimations() {
    const revealItems = document.querySelectorAll(".reveal, .stagger-copy");
    if (!("IntersectionObserver" in window) || reducedMotion.matches) {
      revealItems.forEach((item) => item.classList.add("visible"));
      return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  let counterFrame = null;
  let countersStarted = false;

  function cancelCounterAnimation() {
    if (counterFrame !== null) {
      window.cancelAnimationFrame(counterFrame);
      counterFrame = null;
    }
  }

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;
    const counters = document.querySelectorAll("[data-counter]");

    if (reducedMotion.matches) {
      counters.forEach((counter) => {
        counter.textContent = counter.dataset.counter;
      });
      return;
    }

    const duration = 1400;
    const startTime = performance.now();
    function count(timestamp) {
      const progress = Math.min(1, (timestamp - startTime) / duration);
      counters.forEach((counter) => {
        const target = Number(counter.dataset.counter);
        counter.textContent = String(Math.round(target * progress));
      });
      if (progress < 1) {
        counterFrame = window.requestAnimationFrame(count);
      } else {
        counterFrame = null;
      }
    }
    counterFrame = window.requestAnimationFrame(count);
  }

  function setupCounters() {
    const stats = document.querySelector(".stats-section");
    if (!stats) return;
    if (!("IntersectionObserver" in window) || reducedMotion.matches) {
      animateCounters();
      return;
    }
    const counterObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        animateCounters();
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    counterObserver.observe(stats);
  }

  function setupSvgAnimation() {
    const svg = document.querySelector(".story-drawing");
    if (!svg) return;
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      svg.classList.add("animate");
      return;
    }
    const svgObserver = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        svg.classList.add("animate");
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    svgObserver.observe(svg);
  }

  function registerImageFallback(image) {
    if (image.dataset.fallbackBound === "true") return;
    image.dataset.fallbackBound = "true";
    image.addEventListener("error", () => {
      if (image.dataset.fallbackApplied === "true") return;
      image.dataset.fallbackApplied = "true";
      image.src = "images/hero/hero.jpg";
      image.alt = `${image.alt || "網站示意圖片"}（示意圖片載入中或替代顯示）`;
    });
  }

  function setupImageFallbacks() {
    document.querySelectorAll("img").forEach(registerImageFallback);
  }

  function showToast(message) {
    if (toastMessage) toastMessage.textContent = message;
    toast?.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast?.classList.remove("show"), 3200);
  }

  function setupBudgetMatcher() {
    const root = document.querySelector(".budget-page");
    if (!root) return;

    const coffeeIds = ["classic-americano", "espresso", "latte", "caramel-macchiato", "estate-pour-over", "flower-cold-brew", "iced-latte", "hazelnut-latte"];
    const dessertIds = ["dessert-basque", "dessert-chiffon", "dessert-pudding", "dessert-lemon-tart", "dessert-cinnamon-roll", "dessert-canele", "dessert-croissant", "dessert-yogurt-bowl"];
    const productIds = [...coffeeIds, ...dessertIds];
    const kindById = new Map([
      ...coffeeIds.map((id) => [id, "coffee"]),
      ...dessertIds.map((id) => [id, "dessert"])
    ]);
    const suggestions = [
      { title: "輕鬆小確幸", ids: ["classic-americano", "dessert-pudding"], note: "一杯清爽美式，搭配滑順焦糖布丁。" },
      { title: "溫柔午後", ids: ["latte", "dessert-cinnamon-roll"], note: "奶香拿鐵與肉桂香氣，為午後添一點暖意。" },
      { title: "豐富咖啡時光", ids: ["estate-pour-over", "dessert-basque"], note: "手沖的細緻層次，遇上濃郁乳酪的柔滑。" }
    ];
    const productGrid = root.querySelector("[data-budget-products]");
    const filterGroup = root.querySelector("[data-budget-kind-filter]");
    const selectionItems = root.querySelector("[data-selection-items]");
    const emptyState = root.querySelector("[data-selection-empty]");
    const dropZone = root.querySelector("[data-drop-zone]");
    const input = root.querySelector("[data-budget-input]");
    const inputMessage = root.querySelector("[data-budget-input-message]");
    const presets = root.querySelector("[data-budget-presets]");
    const suggestionsRoot = root.querySelector("[data-budget-suggestions]");
    if (!productGrid || !filterGroup || !selectionItems || !emptyState || !dropZone || !input || !suggestionsRoot) return;

    let budget = 300;
    let selectedItems = {};
    let history = [{}];
    let historyIndex = 0;
    const maxHistory = 30;

    function productPrice(id) {
      const product = products[id];
      return product ? Number(product.price.replace(/[^\d]/g, "")) : 0;
    }

    function money(value) {
      return `NT$${new Intl.NumberFormat("zh-TW").format(value)}`;
    }

    function cloneItems(items) {
      return { ...items };
    }

    function totalFor(items) {
      return Object.entries(items).reduce((total, [id, quantity]) => total + productPrice(id) * quantity, 0);
    }

    function setHistoryButtons() {
      const undo = root.querySelector("[data-budget-undo]");
      const redo = root.querySelector("[data-budget-redo]");
      if (undo) undo.disabled = historyIndex <= 0;
      if (redo) redo.disabled = historyIndex >= history.length - 1;
    }

    function updateCatalogStates() {
      productGrid.querySelectorAll("[data-budget-product]").forEach((card) => {
        const id = card.dataset.budgetProduct;
        const isSelected = Boolean(selectedItems[id]);
        card.classList.toggle("is-added", isSelected);
        const button = card.querySelector("[data-add-product]");
        if (button) {
          button.disabled = isSelected;
          button.textContent = isSelected ? "已加入" : "加入搭配";
          button.setAttribute("aria-label", isSelected ? `${products[id].name}已加入搭配` : `加入${products[id].name}`);
        }
      });
    }

    function renderCatalog() {
      productGrid.replaceChildren(...productIds.map((id) => {
        const product = products[id];
        if (!product) return null;
        const card = document.createElement("article");
        card.className = "budget-product-card";
        card.dataset.budgetProduct = id;
        card.dataset.kind = kindById.get(id);
        card.draggable = true;

        const imageWrap = document.createElement("div");
        imageWrap.className = "budget-product-image";
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.alt;
        image.loading = "lazy";
        registerImageFallback(image);
        imageWrap.append(image);

        const content = document.createElement("div");
        content.className = "budget-product-copy";
        const category = document.createElement("span");
        category.className = "category-label";
        category.textContent = product.category;
        const title = document.createElement("h3");
        title.textContent = product.name;
        const description = document.createElement("p");
        description.textContent = product.description;
        const footer = document.createElement("div");
        footer.className = "budget-product-bottom";
        const price = document.createElement("strong");
        price.textContent = product.price;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "budget-add-button button button-outline";
        button.dataset.addProduct = id;
        button.textContent = "加入搭配";
        button.setAttribute("aria-label", `加入${product.name}`);
        footer.append(price, button);
        content.append(category, title, description, footer);
        card.append(imageWrap, content);
        return card;
      }).filter(Boolean));
      updateCatalogStates();
    }

    function renderSuggestions() {
      suggestionsRoot.replaceChildren(...suggestions.map((suggestion, index) => {
        const card = document.createElement("article");
        card.className = "budget-suggestion-card";
        card.style.setProperty("--suggestion-index", String(index));
        const images = document.createElement("div");
        images.className = "budget-suggestion-images";
        suggestion.ids.forEach((id) => {
          const product = products[id];
          if (!product) return;
          const image = document.createElement("img");
          image.src = product.image;
          image.alt = product.alt;
          image.loading = "lazy";
          registerImageFallback(image);
          images.append(image);
        });
        const title = document.createElement("h3");
        title.textContent = suggestion.title;
        const description = document.createElement("p");
        description.textContent = suggestion.note;
        const list = document.createElement("ul");
        let total = 0;
        suggestion.ids.forEach((id) => {
          const product = products[id];
          if (!product) return;
          total += productPrice(id);
          const item = document.createElement("li");
          const name = document.createElement("span");
          name.textContent = product.name;
          const price = document.createElement("strong");
          price.textContent = product.price;
          item.append(name, price);
          list.append(item);
        });
        const totalLine = document.createElement("div");
        totalLine.className = "suggestion-total";
        const totalLabel = document.createElement("span");
        totalLabel.textContent = "搭配示意總額";
        const totalPrice = document.createElement("strong");
        totalPrice.textContent = money(total);
        totalLine.append(totalLabel, totalPrice);
        const apply = document.createElement("button");
        apply.type = "button";
        apply.className = "button button-outline";
        apply.dataset.applySuggestion = suggestion.ids.join(",");
        apply.dataset.suggestionTitle = suggestion.title;
        apply.textContent = "使用這組搭配";
        card.append(images, title, description, list, totalLine, apply);
        return card;
      }));
    }

    function renderSelection() {
      const ids = productIds.filter((id) => selectedItems[id]);
      emptyState.hidden = ids.length > 0;
      dropZone.classList.toggle("has-selection", ids.length > 0);
      selectionItems.replaceChildren();

      ["coffee", "dessert"].forEach((kind) => {
        const groupIds = ids.filter((id) => kindById.get(id) === kind);
        if (!groupIds.length) return;
        const group = document.createElement("section");
        group.className = "selection-group";
        const heading = document.createElement("h3");
        heading.textContent = kind === "coffee" ? "咖啡飲品" : "甜點輕食";
        const list = document.createElement("ul");
        groupIds.forEach((id) => {
          const product = products[id];
          const quantity = selectedItems[id];
          const item = document.createElement("li");
          item.className = "selection-item";
          const info = document.createElement("div");
          info.className = "selection-item-info";
          const name = document.createElement("strong");
          name.textContent = product.name;
          const unitPrice = document.createElement("span");
          unitPrice.textContent = `${money(productPrice(id))}／份`;
          info.append(name, unitPrice);

          const controls = document.createElement("div");
          controls.className = "quantity-controls";
          const minus = document.createElement("button");
          minus.type = "button";
          minus.dataset.selectionAction = "decrease";
          minus.dataset.productId = id;
          minus.setAttribute("aria-label", `減少${product.name}數量`);
          minus.textContent = "−";
          const quantityText = document.createElement("span");
          quantityText.textContent = String(quantity);
          quantityText.setAttribute("aria-label", `數量 ${quantity}`);
          const plus = document.createElement("button");
          plus.type = "button";
          plus.dataset.selectionAction = "increase";
          plus.dataset.productId = id;
          plus.setAttribute("aria-label", `增加${product.name}數量`);
          plus.textContent = "+";
          controls.append(minus, quantityText, plus);

          const subtotal = document.createElement("strong");
          subtotal.className = "selection-subtotal";
          subtotal.textContent = money(productPrice(id) * quantity);
          const remove = document.createElement("button");
          remove.type = "button";
          remove.className = "selection-remove";
          remove.dataset.selectionAction = "remove";
          remove.dataset.productId = id;
          remove.dataset.remove = id;
          remove.setAttribute("aria-label", `移除${product.name}`);
          remove.textContent = "移除";
          item.append(info, controls, subtotal, remove);
          list.append(item);
        });
        group.append(heading, list);
        selectionItems.append(group);
      });

      updateCatalogStates();
      updateBudgetDisplay();
      setHistoryButtons();
    }

    function updateBudgetDisplay() {
      const total = totalFor(selectedItems);
      const difference = budget - total;
      const percentage = total ? Math.round((total / budget) * 100) : 0;
      const totalOutput = root.querySelector("[data-budget-total]");
      const budgetOutput = root.querySelector("[data-current-budget]");
      const differenceOutput = root.querySelector("[data-budget-difference]");
      const differenceLabel = root.querySelector("[data-budget-difference-label]");
      const progress = root.querySelector("[data-budget-progress]");
      const progressBar = root.querySelector("[data-budget-progress-bar]");
      const usage = root.querySelector("[data-budget-usage]");
      const result = root.querySelector("[data-budget-result]");
      const differenceRow = root.querySelector("[data-budget-difference-row]");

      if (totalOutput) totalOutput.textContent = money(total);
      if (budgetOutput) budgetOutput.textContent = money(budget);
      if (differenceOutput) differenceOutput.textContent = money(Math.abs(difference));
      if (differenceLabel) differenceLabel.textContent = difference < 0 ? "超出預算" : difference === 0 && total > 0 ? "剛好用完預算" : "剩餘預算";
      if (differenceRow) differenceRow.classList.toggle("is-over", difference < 0);
      if (progress) {
        progress.setAttribute("aria-valuenow", String(Math.min(100, percentage)));
        progress.setAttribute("aria-valuetext", `預算使用 ${percentage}%`);
        progress.classList.toggle("is-over", difference < 0);
      }
      if (progressBar) progressBar.style.width = `${Math.min(100, percentage)}%`;
      if (usage) usage.textContent = `預算使用 ${percentage}%${percentage > 100 ? `，超出 ${percentage - 100}%` : ""}`;
      if (!result) return;

      if (!total) {
        result.className = "budget-result-message";
        result.textContent = "先挑選喜歡的商品，開始規劃今天的咖啡時光。";
      } else if (difference < 0) {
        result.className = "budget-result-message is-over";
        result.innerHTML = "<strong>再調整一點點，就更剛好了</strong><span>目前搭配超出預算，可以試著更換商品或調整數量，找到更適合的組合。</span>";
      } else if (difference === 0) {
        result.className = "budget-result-message is-exact";
        result.innerHTML = "<strong>完美搭配，剛好不多不少！</strong><span>你的搭配剛好用完預算，為今天選了一份完整的咖啡時光。</span>";
      } else {
        result.className = "budget-result-message is-within";
        result.innerHTML = "<strong>剛剛好的咖啡時光！</strong><span>這份搭配落在你的預算範圍內，現在就享受這份美好吧。</span>";
      }
    }

    function commitItems(nextItems) {
      const nextSnapshot = cloneItems(nextItems);
      if (JSON.stringify(nextSnapshot) === JSON.stringify(selectedItems)) return false;
      history = history.slice(0, historyIndex + 1);
      history.push(nextSnapshot);
      if (history.length > maxHistory + 1) history.shift();
      historyIndex = history.length - 1;
      selectedItems = nextSnapshot;
      renderSelection();
      return true;
    }

    function addProduct(id, moveFocus = false) {
      if (!products[id] || !kindById.has(id)) return;
      if (selectedItems[id]) {
        showToast(`${products[id].name}已在搭配中，可使用數量按鈕調整。`);
        return;
      }
      commitItems({ ...selectedItems, [id]: 1 });
      if (moveFocus) window.requestAnimationFrame(() => selectionItems.querySelector(`[data-remove="${id}"]`)?.focus());
    }

    function setBudget(value) {
      budget = value;
      input.value = String(value);
      input.removeAttribute("aria-invalid");
      inputMessage?.classList.remove("is-error");
      if (inputMessage) inputMessage.textContent = `目前預算設定為 ${money(value)}。`;
      const presetButtons = presets?.querySelectorAll("[data-budget-value]") || [];
      presetButtons.forEach((button) => {
        const active = Number(button.dataset.budgetValue) === value;
        button.classList.toggle("is-selected", active);
        button.setAttribute("aria-pressed", String(active));
      });
      renderSelection();
    }

    function validateBudgetInput(restoreOnError = false) {
      const rawValue = input.value.trim();
      const value = Number(rawValue);
      const valid = /^\d+$/.test(rawValue) && Number.isSafeInteger(value) && value >= 50 && value <= 5000;
      if (!valid) {
        input.setAttribute("aria-invalid", "true");
        inputMessage?.classList.add("is-error");
        if (inputMessage) inputMessage.textContent = rawValue === ""
          ? "請輸入預算金額（NT$50–NT$5,000）。"
          : "預算請輸入 NT$50 至 NT$5,000 的整數金額。";
        if (restoreOnError) {
          input.value = String(budget);
          input.removeAttribute("aria-invalid");
          inputMessage?.classList.remove("is-error");
          if (inputMessage) inputMessage.textContent = `輸入無效，已恢復為 ${money(budget)}。`;
        }
        return false;
      }
      setBudget(value);
      return true;
    }

    renderCatalog();
    renderSuggestions();
    renderSelection();

    presets?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-budget-value]");
      if (button) setBudget(Number(button.dataset.budgetValue));
    });
    input.addEventListener("input", () => validateBudgetInput(false));
    input.addEventListener("change", () => validateBudgetInput(true));

    filterGroup.addEventListener("click", (event) => {
      const button = event.target.closest("[data-kind]");
      if (!button) return;
      filterGroup.querySelectorAll("[data-kind]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-selected", active);
        item.setAttribute("aria-pressed", String(active));
      });
      const kind = button.dataset.kind;
      let visible = 0;
      productGrid.querySelectorAll("[data-budget-product]").forEach((card) => {
        card.hidden = kind !== "all" && card.dataset.kind !== kind;
        if (!card.hidden) visible += 1;
      });
      const status = root.querySelector("[data-budget-product-status]");
      if (status) status.textContent = kind === "all" ? "共 16 款示意商品" : `顯示 ${visible} 款${kind === "coffee" ? "咖啡飲品" : "甜點輕食"}`;
    });

    productGrid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-add-product]");
      if (button && !button.disabled) addProduct(button.dataset.addProduct, true);
    });
    productGrid.addEventListener("dragstart", (event) => {
      const card = event.target.closest("[data-budget-product]");
      if (!card || selectedItems[card.dataset.budgetProduct]) {
        event.preventDefault();
        return;
      }
      event.dataTransfer.setData("text/plain", card.dataset.budgetProduct);
      event.dataTransfer.effectAllowed = "copy";
      card.classList.add("is-dragging");
    });
    productGrid.addEventListener("dragend", (event) => event.target.closest("[data-budget-product]")?.classList.remove("is-dragging"));
    dropZone.addEventListener("dragover", (event) => {
      if (!event.dataTransfer.types.includes("text/plain")) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "copy";
      dropZone.classList.add("is-drop-active");
    });
    dropZone.addEventListener("dragleave", (event) => {
      if (!dropZone.contains(event.relatedTarget)) dropZone.classList.remove("is-drop-active");
    });
    dropZone.addEventListener("drop", (event) => {
      event.preventDefault();
      dropZone.classList.remove("is-drop-active");
      const id = event.dataTransfer.getData("text/plain");
      if (kindById.has(id)) addProduct(id);
    });

    selectionItems.addEventListener("click", (event) => {
      const button = event.target.closest("[data-selection-action]");
      if (!button) return;
      const { productId, selectionAction } = button.dataset;
      if (!selectedItems[productId]) return;
      const removesItem = selectionAction === "remove" || (selectionAction === "decrease" && selectedItems[productId] === 1);
      const nextItems = cloneItems(selectedItems);
      if (selectionAction === "increase") nextItems[productId] += 1;
      if (selectionAction === "decrease") {
        if (nextItems[productId] === 1) {
          if (!window.confirm(`「${products[productId].name}」數量已是 1，是否移除此商品？`)) return;
          delete nextItems[productId];
        } else {
          nextItems[productId] -= 1;
        }
      }
      if (selectionAction === "remove") delete nextItems[productId];
      if (!commitItems(nextItems)) return;
      window.requestAnimationFrame(() => {
        const sameControl = !removesItem
          ? selectionItems.querySelector(`[data-selection-action="${selectionAction}"][data-product-id="${productId}"]`)
          : null;
        const fallbackControl = selectionItems.querySelector("[data-remove]");
        (sameControl || fallbackControl || root.querySelector("[data-budget-summary-title]"))?.focus();
      });
    });

    root.querySelector("[data-budget-undo]")?.addEventListener("click", () => {
      if (historyIndex <= 0) return;
      historyIndex -= 1;
      selectedItems = cloneItems(history[historyIndex]);
      renderSelection();
      showToast("已撤銷上一個搭配操作。");
    });
    root.querySelector("[data-budget-redo]")?.addEventListener("click", () => {
      if (historyIndex >= history.length - 1) return;
      historyIndex += 1;
      selectedItems = cloneItems(history[historyIndex]);
      renderSelection();
      showToast("已重做搭配操作。");
    });
    root.querySelector("[data-budget-clear]")?.addEventListener("click", () => {
      if (!Object.keys(selectedItems).length) {
        showToast("目前沒有商品可以清空。");
        return;
      }
      if (window.confirm("確定要清空目前搭配的商品嗎？")) commitItems({});
    });
    root.querySelector("[data-budget-restart]")?.addEventListener("click", () => {
      if (!window.confirm("重新開始會清空商品、預算與操作紀錄，是否繼續？")) return;
      selectedItems = {};
      history = [{}];
      historyIndex = 0;
      setBudget(300);
      showToast("已重新開始，預算與商品搭配都已重設。");
    });
    suggestionsRoot.addEventListener("click", (event) => {
      const button = event.target.closest("[data-apply-suggestion]");
      if (!button) return;
      const ids = button.dataset.applySuggestion.split(",").filter((id) => kindById.has(id));
      if (!window.confirm(`使用「${button.dataset.suggestionTitle}」會取代目前搭配，是否繼續？`)) return;
      const nextItems = {};
      ids.forEach((id) => { nextItems[id] = 1; });
      commitItems(nextItems);
      showToast("示意搭配已套用，金額已重新計算。");
      root.querySelector("[data-budget-summary-title]")?.focus({ preventScroll: true });
    });

    root.querySelector("[data-budget-copy]")?.addEventListener("click", async () => {
      const entries = productIds.filter((id) => selectedItems[id]);
      if (!entries.length) {
        showToast("先加入商品，再複製搭配摘要。");
        return;
      }
      const total = totalFor(selectedItems);
      const remaining = budget - total;
      const lines = [
        "蓁人咖啡館｜我的咖啡搭配",
        "",
        ...entries.map((id) => `${products[id].name} x ${selectedItems[id]}：${money(productPrice(id) * selectedItems[id])}`),
        "",
        `總計：${money(total)}`,
        `預算：${money(budget)}`,
        remaining >= 0 ? `剩餘：${money(remaining)}` : `超出：${money(Math.abs(remaining))}`,
        "",
        "一杯咖啡，一段慢下來的時光。"
      ];
      const text = lines.join("\n");
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch {
        copied = false;
      }
      if (!copied) {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.className = "clipboard-fallback";
        document.body.append(textarea);
        textarea.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        textarea.remove();
      }
      if (!copied) {
        const fallback = root.querySelector("[data-copy-fallback]");
        const fallbackText = root.querySelector("[data-copy-text]");
        if (fallback && fallbackText) {
          fallbackText.value = text;
          fallback.hidden = false;
          fallbackText.focus();
          fallbackText.select();
          showToast("請在下方文字框手動複製搭配摘要。");
          return;
        }
      }
      showToast("搭配摘要已複製到剪貼簿。");
    });
    root.querySelector("[data-copy-fallback-close]")?.addEventListener("click", () => {
      const fallback = root.querySelector("[data-copy-fallback]");
      fallback.hidden = true;
      root.querySelector("[data-budget-copy]")?.focus();
    });
  }

  function setupContactForm() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;
    const success = document.querySelector("[data-contact-success]");
    const message = form.elements.namedItem("message");
    const messageCount = form.querySelector("[data-message-count]");
    const fields = ["name", "email", "topic", "message", "consent"];
    const errors = new Map(fields.map((name) => [name, form.querySelector(`[data-error-for="${name}"]`)]));

    function setFieldError(name, text) {
      const field = form.elements.namedItem(name);
      const error = errors.get(name);
      if (field) {
        if (text) field.setAttribute("aria-invalid", "true");
        else field.removeAttribute("aria-invalid");
      }
      if (error) error.textContent = text;
    }

    function fieldError(name) {
      const field = form.elements.namedItem(name);
      if (name === "name") return field.value.trim() ? "" : "請填寫姓名。";
      if (name === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()) ? "" : "請輸入有效的電子郵件格式。";
      if (name === "topic") return field.value ? "" : "請選擇聯絡主題。";
      if (name === "message") {
        const length = [...field.value].length;
        return length > 1000 ? "訊息不可超過 1,000 字。" : field.value.trim().length >= 10 ? "" : "訊息至少需要 10 個字。";
      }
      if (name === "consent") return field.checked ? "" : "請先確認表單資料使用方式。";
      return "";
    }

    function validate() {
      fields.forEach((name) => setFieldError(name, fieldError(name)));
      return fields.filter((name) => fieldError(name));
    }

    message?.addEventListener("input", () => {
      if (messageCount) messageCount.textContent = String([...message.value].length);
      if (message.getAttribute("aria-invalid") === "true") setFieldError("message", fieldError("message"));
    });
    form.addEventListener("input", (event) => {
      const name = event.target.name;
      if (errors.has(name) && event.target.getAttribute("aria-invalid") === "true" && name !== "message") {
        setFieldError(name, fieldError(name));
      }
    });
    form.addEventListener("change", (event) => {
      const name = event.target.name;
      if (errors.has(name) && event.target.getAttribute("aria-invalid") === "true" && name !== "message") {
        setFieldError(name, fieldError(name));
      }
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const invalid = validate();
      if (invalid.length) {
        form.elements.namedItem(invalid[0]).focus();
        return;
      }
      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.focus();
      }
    });
    document.querySelector("[data-contact-reset]")?.addEventListener("click", () => {
      form.reset();
      fields.forEach((name) => setFieldError(name, ""));
      if (messageCount) messageCount.textContent = "0";
      form.hidden = false;
      if (success) success.hidden = true;
      form.elements.namedItem("name").focus();
    });
  }

  function setupFaq() {
    const faq = document.querySelector("[data-faq-list]");
    if (!faq) return;
    faq.querySelectorAll("details").forEach((item) => {
      const summary = item.querySelector("summary");
      if (!summary) return;
      summary.setAttribute("aria-expanded", String(item.open));
      item.addEventListener("toggle", () => {
        if (item.open) {
          faq.querySelectorAll("details[open]").forEach((other) => {
            if (other !== item) other.open = false;
          });
        }
        summary.setAttribute("aria-expanded", String(item.open));
      });
    });
  }

  function handleMotionPreference(event) {
    if (event.matches) {
      cancelCounterAnimation();
      document.querySelectorAll("[data-counter]").forEach((counter) => {
        counter.textContent = counter.dataset.counter;
      });
      document.querySelectorAll(".reveal, .stagger-copy, .timeline-item").forEach((item) => {
        item.classList.add("visible");
      });
    }
  }

  function setupBrewingSteps() {
    const explorer = document.querySelector("[data-brewing-explorer]");
    if (!explorer) return;

    const steps = [
      {
        title: "精選咖啡豆",
        description: "每一杯咖啡的風味，都從咖啡豆開始。選擇適合自己的豆子，決定了這杯咖啡的個性。",
        points: ["選擇喜歡的產地與風味。", "留意咖啡豆的新鮮程度。", "依照喜好的酸度與醇厚度挑選。"],
        image: "images/brand/story.jpg",
        alt: "新鮮咖啡豆與咖啡麻布袋示意照片"
      },
      {
        title: "細緻研磨",
        description: "研磨粗細會影響咖啡萃取速度，適當的研磨能讓咖啡呈現更平衡的風味。",
        points: ["依照沖煮方式調整粗細。", "研磨後盡量儘早沖煮。", "留意粉末顆粒是否均勻。"],
        image: "images/coffee/coffee.jpg",
        alt: "手搖磨豆機與咖啡粉示意照片"
      },
      {
        title: "溫柔準備",
        description: "將濾杯、濾紙與分享壺準備好，並以熱水溫潤器具，讓沖煮過程更加順暢。",
        points: ["摺好濾紙並放入濾杯。", "以熱水溫潤濾紙與器具。", "倒掉分享壺中的溫潤用水。"],
        image: "images/coffee/pour-over.jpg",
        alt: "手沖濾杯、濾紙與分享壺示意照片"
      },
      {
        title: "慢慢注水",
        description: "以穩定的水流注入熱水，讓咖啡粉均勻吸水，逐步釋放香氣與風味。",
        points: ["先以少量熱水悶蒸。", "觀察咖啡粉膨脹與排氣。", "分段穩定注水，避免過度攪動。"],
        image: "images/brand/story.jpg",
        alt: "手沖壺向咖啡粉注水示意照片"
      },
      {
        title: "享受咖啡時光",
        description: "當咖啡萃取完成，先感受香氣，再慢慢品嚐，體驗咖啡從溫度到風味的變化。",
        points: ["讓咖啡稍微降溫。", "先聞香，再小口品嚐。", "留意酸度、甜感與尾韻。"],
        image: "images/coffee/latte.jpg",
        alt: "完成的手沖咖啡與咖啡杯示意照片"
      }
    ];
    const tabs = [...explorer.querySelectorAll("[data-step-index]")];
    const panel = explorer.querySelector("#brewing-panel");
    const image = explorer.querySelector("[data-brewing-image]");
    const title = explorer.querySelector("[data-step-title]");
    const description = explorer.querySelector("[data-step-description]");
    const points = explorer.querySelector("[data-step-points]");
    const count = explorer.querySelector("[data-step-count]");
    const progress = explorer.querySelector("[data-step-progress]");
    const progressLabel = explorer.querySelector("[data-step-progress-label]");
    const progressBar = explorer.querySelector("[data-step-progress-bar]");
    const previous = explorer.querySelector("[data-step-previous]");
    const next = explorer.querySelector("[data-step-next]");
    if (!tabs.length || !panel || !image || !title || !description || !points || !progress || !previous || !next) return;

    let activeIndex = 0;
    function showStep(index, moveFocus = false) {
      const newIndex = Math.max(0, Math.min(steps.length - 1, index));
      const step = steps[newIndex];
      activeIndex = newIndex;

      tabs.forEach((tab, tabIndex) => {
        const active = tabIndex === newIndex;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });

      panel.setAttribute("aria-labelledby", tabs[newIndex].id);
      title.textContent = step.title;
      description.textContent = step.description;
      image.src = step.image;
      image.alt = step.alt;
      points.replaceChildren(...step.points.map((text) => {
        const item = document.createElement("li");
        item.textContent = text;
        return item;
      }));
      if (count) count.textContent = `STEP ${String(newIndex + 1).padStart(2, "0")} / 05`;
      if (progressLabel) progressLabel.textContent = `${newIndex + 1} / 5`;
      progress.setAttribute("aria-valuenow", String(newIndex + 1));
      if (progressBar) progressBar.style.width = `${((newIndex + 1) / steps.length) * 100}%`;
      previous.disabled = newIndex === 0;
      next.disabled = newIndex === steps.length - 1;

      if (!reducedMotion.matches) {
        panel.classList.remove("step-panel-enter");
        window.requestAnimationFrame(() => panel.classList.add("step-panel-enter"));
      }
      if (moveFocus) tabs[newIndex].focus();
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => showStep(Number(tab.dataset.stepIndex)));
    });
    explorer.querySelector('[role="tablist"]')?.addEventListener("keydown", (event) => {
      let nextIndex = activeIndex;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (activeIndex + 1) % steps.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (activeIndex - 1 + steps.length) % steps.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = steps.length - 1;
      else return;
      event.preventDefault();
      showStep(nextIndex, true);
    });
    previous.addEventListener("click", () => showStep(activeIndex - 1));
    next.addEventListener("click", () => showStep(activeIndex + 1));
    showStep(0);
  }

  function setupFlavorExplorer() {
    const form = document.querySelector("[data-flavor-quiz]");
    const result = document.querySelector("[data-flavor-result]");
    if (!form || !result) return;

    const labels = {
      acidity: ["低酸：柔和溫順", "中酸：清爽平衡", "高酸：明亮活潑"],
      sweetness: ["低甜：乾淨純粹", "中甜：自然柔和", "高甜：圓潤香甜"],
      bitterness: ["低苦：清爽順口", "中苦：平衡醇香", "高苦：濃郁深沉"],
      body: ["輕盈：清爽細緻", "中等：圓潤平衡", "厚實：飽滿濃郁"]
    };
    const profiles = {
      fresh: {
        title: "清新果香型",
        description: "你偏愛明亮、輕盈的咖啡感受，花果與柑橘調性或許很對你的胃口。",
        direction: "可以試試淺焙手沖或帶有花果香氣的咖啡，感受清亮而細緻的層次。",
        products: ["estate-pour-over", "flower-cold-brew"]
      },
      soft: {
        title: "柔和甜感型",
        description: "自然的甜感與柔順口感是你的舒適圈，焦糖、蜂蜜或奶香調性值得探索。",
        direction: "可以試試中淺焙咖啡、拿鐵，或帶有焦糖與蜂蜜印象的風味。",
        products: ["latte", "hazelnut-latte"]
      },
      rich: {
        title: "濃郁醇厚型",
        description: "你喜歡飽滿的口感與較深的風味，咖啡的厚度和烘焙香氣對你很重要。",
        direction: "可以試試中深焙、美式或濃縮咖啡，探索堅果與巧克力般的醇厚感。",
        products: ["espresso", "classic-americano"]
      },
      balanced: {
        title: "平衡順口型",
        description: "你傾向各項風味均衡的咖啡，順口、圓潤而不過度突出，是你的日常選擇。",
        direction: "可以從中焙咖啡、經典拿鐵或配方咖啡開始，慢慢找到喜歡的細節。",
        products: ["latte", "classic-americano"]
      },
      bright: {
        title: "明亮層次型",
        description: "你喜歡清爽中帶有變化的風味，酸甜平衡與細緻層次能讓你感到有趣。",
        direction: "可以試試單一產區手沖或花果調性咖啡，感受風味隨溫度慢慢展開。",
        products: ["estate-pour-over", "flower-cold-brew"]
      },
      cocoa: {
        title: "深沉可可型",
        description: "你能享受明顯的苦韻與厚實口感，可可、烘焙與堅果香氣可能很合你的喜好。",
        direction: "可以試試中深焙、濃縮咖啡，或以奶香平衡巧克力般的深沉調性。",
        products: ["espresso", "hazelnut-latte"]
      }
    };
    const recommendationReasons = {
      "estate-pour-over": "細緻手沖呈現產地風味與花果層次。",
      "flower-cold-brew": "低溫萃取帶來清爽、柔和的果香印象。",
      latte: "咖啡與綿密牛奶交融，口感柔順平衡。",
      "hazelnut-latte": "榛果香氣與咖啡交織，帶來溫暖堅果調性。",
      espresso: "短萃取濃縮咖啡，香氣集中而飽滿。",
      "classic-americano": "乾淨純粹的咖啡風味，適合感受豆子本身的表現。"
    };
    const preferenceNames = ["acidity", "sweetness", "bitterness", "body"];
    const profileTargets = [
      { id: "balanced", values: { acidity: 2, sweetness: 2, bitterness: 2, body: 2 } },
      { id: "fresh", values: { acidity: 3, sweetness: 2, bitterness: 1, body: 1 } },
      { id: "soft", values: { acidity: 1, sweetness: 3, bitterness: 1, body: 2 } },
      { id: "rich", values: { acidity: 1, sweetness: 1, bitterness: 3, body: 3 } },
      { id: "bright", values: { acidity: 3, sweetness: 2, bitterness: 1, body: 2 } },
      { id: "cocoa", values: { acidity: 1, sweetness: 2, bitterness: 3, body: 3 } }
    ];
    const preferenceText = {
      acidity: "酸度",
      sweetness: "甜感",
      bitterness: "苦味",
      body: "醇厚度"
    };
    const message = form.querySelector("[data-flavor-message]");
    const recommendations = result.querySelector("[data-recommended-products]");
    const radar = result.querySelector("[data-radar]");
    const radarShape = result.querySelector("[data-radar-shape]");
    const radarDescription = result.querySelector("[data-radar-description]");
    if (!recommendations || !radar || !radarShape) return;

    function readPreferences() {
      const preferences = {};
      preferenceNames.forEach((name) => {
        const selected = form.querySelector(`input[name="${name}"]:checked`);
        if (selected) preferences[name] = Number(selected.value);
      });
      return preferences;
    }

    function chooseProfile(preferences) {
      const closest = profileTargets.reduce((best, candidate) => {
        const distance = preferenceNames.reduce(
          (total, name) => total + Math.abs(preferences[name] - candidate.values[name]),
          0
        );
        return distance < best.distance ? { id: candidate.id, distance } : best;
      }, { id: "balanced", distance: Infinity });
      return profiles[closest.id];
    }

    function updateRadar(preferences) {
      const center = 150;
      const radius = 90;
      const vectors = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      const values = preferenceNames.map((name) => preferences[name]);
      const points = values.map((value, index) => {
        const scale = (value / 3) * radius;
        const x = center + vectors[index][0] * scale;
        const y = center + vectors[index][1] * scale;
        const point = radar.querySelector(`[data-radar-point="${index}"]`);
        point?.setAttribute("cx", String(x));
        point?.setAttribute("cy", String(y));
        return `${x},${y}`;
      });
      radarShape.setAttribute("points", points.join(" "));
      if (radarDescription) {
        radarDescription.textContent = preferenceNames.map((name, index) => `${preferenceText[name]}${values[index]}級`).join("、");
      }
    }

    function renderRecommendations(profile) {
      recommendations.replaceChildren(...profile.products.map((productId) => {
        const product = products[productId];
        if (!product) return null;
        const card = document.createElement("article");
        card.className = "recommended-product";
        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.alt;
        image.loading = "lazy";
        registerImageFallback(image);
        const content = document.createElement("div");
        const title = document.createElement("h5");
        title.textContent = product.name;
        const reason = document.createElement("p");
        reason.textContent = recommendationReasons[productId] || "這款咖啡或許值得你試試。";
        const link = document.createElement("a");
        link.className = "arrow-link";
        link.href = "coffee.html";
        link.textContent = "前往咖啡飲品";
        content.append(title, reason, link);
        card.append(image, content);
        return card;
      }).filter(Boolean));
    }

    form.addEventListener("change", () => {
      const preferences = readPreferences();
      const missingCount = preferenceNames.length - Object.keys(preferences).length;
      if (message) {
        message.textContent = missingCount === 0
          ? "四項偏好都已選好，現在可以探索你的咖啡風味。"
          : `還有 ${missingCount} 組偏好尚未選擇。`;
      }
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const preferences = readPreferences();
      const missingGroup = preferenceNames.find((name) => !Object.prototype.hasOwnProperty.call(preferences, name));
      if (missingGroup) {
        if (message) message.textContent = "請先完成四組偏好選擇，再探索你的咖啡風味。";
        form.querySelector(`input[name="${missingGroup}"]`)?.focus();
        return;
      }

      const profile = chooseProfile(preferences);
      result.querySelector("[data-result-title]").textContent = profile.title;
      result.querySelector("[data-result-description]").textContent = profile.description;
      result.querySelector("[data-result-direction]").textContent = profile.direction;
      preferenceNames.forEach((name) => {
        const target = result.querySelector(`[data-result-${name}]`);
        if (target) target.textContent = labels[name][preferences[name] - 1];
      });
      updateRadar(preferences);
      renderRecommendations(profile);
      result.hidden = false;
      result.classList.remove("is-visible");
      window.requestAnimationFrame(() => result.classList.add("is-visible"));
      if (message) message.textContent = `完成探索：${profile.title}。可修改偏好後再次探索。`;
      result.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
    });

    result.querySelector("[data-flavor-reset]")?.addEventListener("click", () => {
      form.reset();
      result.hidden = true;
      result.classList.remove("is-visible");
      if (message) message.textContent = "已清除選擇，請重新完成四組偏好。";
      form.querySelector('input[name="acidity"]')?.focus();
    });
  }

  setupNavigation();
  setupCopyrightYear();
  setupReadingProgress();
  setupIntroAnimation();
  setupProductModal();
  setupCatalogFilters();
  setupPlaceholderLinks();
  setupRevealAnimations();
  setupCounters();
  setupSvgAnimation();
  setupImageFallbacks();
  setupBrewingSteps();
  setupFlavorExplorer();
  setupBudgetMatcher();
  setupContactForm();
  setupFaq();
  reducedMotion.addEventListener?.("change", handleMotionPreference);
})();
