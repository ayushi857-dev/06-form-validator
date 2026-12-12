    const form = document.getElementById("form");
    const submitBtn = document.getElementById("submit");
    const success = document.getElementById("success");
    const fields = {
      name: { el: document.getElementById("name"), wrap: document.getElementById("f-name"), validate: v => v.trim().length >= 3 ? "" : "Name must be at least 3 characters" },
      email: { el: document.getElementById("email"), wrap: document.getElementById("f-email"), validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter a valid email address" },
      phone: { el: document.getElementById("phone"), wrap: document.getElementById("f-phone"), validate: v => /^\d{10}$/.test(v) ? "" : "Phone must be exactly 10 digits" },
      password: { el: document.getElementById("password"), wrap: document.getElementById("f-password"), validate: v => passwordErrors(v) },
    };

    function passwordChecks(v) {
      return { len: v.length >= 8, upper: /[A-Z]/.test(v), num: /\d/.test(v), sym: /[^A-Za-z0-9]/.test(v) };
    }
    function passwordErrors(v) {
      const c = passwordChecks(v);
      if (!v) return "Password is required";
      if (!c.len) return "Password must be at least 8 characters";
      if (!c.upper) return "Add an uppercase letter";
      if (!c.num) return "Add a number";
      if (!c.sym) return "Add a symbol";
      return "";
    }

    function setField(key) {
      const f = fields[key];
      const err = f.validate(f.el.value);
      const touched = f.el.dataset.touched === "1";
      const msg = f.wrap.querySelector(".msg");
      f.wrap.classList.remove("bad", "good");
      if (!f.el.value && !touched) { msg.textContent = ""; return false; }
      if (err) {
        f.wrap.classList.add("bad");
        msg.textContent = err;
        return false;
      }
      f.wrap.classList.add("good");
      msg.textContent = "Looks good ✓";
      return true;
    }

    function updatePassword() {
      const v = fields.password.el.value;
      const c = passwordChecks(v);
      document.querySelectorAll("#rules li").forEach(li => li.classList.toggle("ok", c[li.dataset.rule]));
      const score = Object.values(c).filter(Boolean).length;
      document.getElementById("meter").style.width = (score / 4 * 100) + "%";
    }

    function updateSubmit() {
      const allValid = Object.keys(fields).every(k => !fields[k].validate(fields[k].el.value));
      submitBtn.disabled = !allValid;
    }

    Object.keys(fields).forEach(key => {
      const f = fields[key];
      f.el.addEventListener("blur", () => { f.el.dataset.touched = "1"; setField(key); });
      f.el.addEventListener("input", () => {
        if (key === "phone") f.el.value = f.el.value.replace(/\D/g, "");
        setField(key);
        if (key === "password") updatePassword();
        updateSubmit();
      });
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      Object.keys(fields).forEach(k => { fields[k].el.dataset.touched = "1"; setField(k); });
      updateSubmit();
      if (submitBtn.disabled) {
        document.querySelector(".field.bad input")?.focus();
        return;
      }
      submitBtn.textContent = "Creating account...";
      submitBtn.disabled = true;
      setTimeout(() => {
        form.style.display = "none";
        success.classList.add("show");
      }, 900);
    });
  
