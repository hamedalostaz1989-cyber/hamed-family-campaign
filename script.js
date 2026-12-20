const shareButton = document.querySelector("#shareButton");
const toast = document.querySelector("#toast");
const menuButton = document.querySelector("#menuButton");
const navLinks = document.querySelector(".nav-links");
const campaignUrl = "https://gofund.me/06466bd12";

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: "ساعدوا عائلة حامد في غزة",
    text: "ساعدوا عائلتي على الحصول على الأمان والرعاية والاحتياجات الأساسية.",
    url: campaignUrl
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(campaignUrl);
  } catch (error) {
    const input = document.createElement("textarea");
    input.value = campaignUrl;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }

  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
});

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const languageToggle = document.querySelector("#languageToggle");

languageToggle?.addEventListener("click", () => {
  const html = document.documentElement;
  const isArabic = html.lang === "ar";
  const nextLanguage = isArabic ? "en" : "ar";

  html.lang = nextLanguage;
  html.dir = nextLanguage === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
    element.textContent = element.dataset[nextLanguage];
  });

  languageToggle.textContent = nextLanguage === "ar" ? "English" : "العربية";
  languageToggle.setAttribute("aria-label", nextLanguage === "ar" ? "Switch to English" : "Switch to Arabic");
  document.title = nextLanguage === "ar" ? "معاً لدعم عائلة حامد" : "Help Hamed's Family in Gaza";
});
