(function () {
  var form = document.getElementById("trialForm");
  var waBtn = document.getElementById("whatsappConfirmBtn");
  if (!form || !waBtn) return;

  function buildWhatsAppUrl() {
    var name = (document.getElementById("fullName").value || "").trim();
    var category = (document.getElementById("category").value || "").trim();
    var age = (document.getElementById("studentAge").value || "").trim();
    var country = (document.getElementById("country").value || "").trim();
    var phone = (document.getElementById("whatsapp").value || "").trim();
    var goal = (document.getElementById("goal").value || "").trim();

    var lines = [
      "السلام عليكم، أرغب في حجز حصة تجريبية مجانية في محفوظ أونلاين:"
    ];
    if (name) lines.push("الاسم: " + name);
    if (category) lines.push("الفئة: " + category);
    if (age) lines.push("عمر الطالب: " + age);
    if (country) lines.push("الدولة/التوقيت: " + country);
    if (phone) lines.push("رقم الواتساب: " + phone);
    if (goal) lines.push("الهدف: " + goal);

    var text = encodeURIComponent(lines.join("\n"));
    return "https://wa.me/201500605409?text=" + text;
  }

  function syncWhatsAppLink() {
    waBtn.setAttribute("href", buildWhatsAppUrl());
  }

  form.addEventListener("input", syncWhatsAppLink);
  form.addEventListener("change", syncWhatsAppLink);
  waBtn.addEventListener("click", syncWhatsAppLink);
})();
