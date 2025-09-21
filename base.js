function calculateEntropy(password) {
  let ps = 0;
  let min = false, maj = false, num = false, sym = false;


  if (/[a-z]/.test(password)) {
    ps += 26;
    min = true;
    }
  if (/[A-Z]/.test(password)) { 
    ps += 26;
    maj = true;
    }
  if (/[0-9]/.test(password)) {
    ps += 10;
    num = true;
    }
  if (/[^a-zA-Z0-9]/.test(password)) {
    ps += 33; 
    sym = true;
  }

  const entropy = password.length * Math.log2(ps || 1);
  return entropy;
}

// Embedded list of common passwords (lowercased)
const COMMON_PASSWORDS = new Set([
  "password","123456","qwerty","123456789","abc123","admin","password123","iloveyou","letmein","football","1234567","123123","sunshine","master","1234","welcome","shadow","monkey","password1","superman","12345","12345678","qwertyuiop","111111","1234567890","123","password123456","admin123","test","qazwsx","123qwe","asdf","7777777","777777","password!","qwerty123","123321","123abc","1234qwer","dragon","123qweasd","696969","mustang","zaq1zaq1","football1","passw0rd","jordan23","harley","123456a","hello123","pass","baseball","1qaz2wsx","qwer1234","abcd1234","qwe123","qwerty12345","access","flower","michael","abc123456","solo","qazwsxedc","welcome1","123abc123","thomas","killer","trustno1","george","charlie","test123","1q2w3e4r","121212","aaa","123qwezxc","1qazxsw2","1234abcd","password12","qwertyuio","jessica","1234abcd","iloveyou1","computer","jennifer","shadow1","whatever","hockey","zaqwsx","matthew","asdfgh","123zxcvbn","letmein1","pass1234","1234qazwsx","12345a","love123","football123","123456789qwe","blink182","1qazxsw23","pass123","basketball","passw0rd!","hello","football!","starwars","1q2w3e","pass123!","baseball1","master123","qwerty1234","iloveyou123","princess","football12","monkey1","summer","123qwe!@#","football2","chocolate","corvette","cheese","passw0rd1","football!","passw0rd123","football!1","qazwsxedc1","passw0rd!1","football!12","password12!","qwerty123456","passw0rd!123","football!123","shadow123","superman1","michael1","12341234","1qaz2wsx3edc","football1234","123456!@#","1111","123qweasd!@#","football!1234","12345!@#","123qwe!@#asd","football!12345","1234abcd!","football12345","passw0rd!1234","iloveyou!@#","letmein123","passw0rd123!","abc123!","password!123","1234qwer!","qwerty!@#","asdf!@#","trustno1!","football1!","iloveyou1234","starwars1","zaq1zaq1!","1qaz2wsx!@#","password1!","football12!","sunshine1","123qwe!@#zxc","123!@#qwe","master1","1234abcd1","password!1","123456!@#qwe","password123!","football!1","qwerty!@#123","1234qwer1","12345!@#1","1234qazwsx!","1234!@#qwer","passw0rd1!","iloveyou!@#1","password!1234","1234qwer!@#","123456qwerty","football!123!","123456a!","passw0rd!12345","1234567a","1234567q","1234567z","1234567@","1234567#","1234567!","1234567$","1234567%","1234567^","1234567&","1234567*","1234567(","1234567)"
]);

function getMissingParts(password) {
  const missing = [];
  if (!/[a-z]/.test(password)) missing.push("lowercase letters");
  if (!/[A-Z]/.test(password)) missing.push("uppercase letters");
  if (!/[0-9]/.test(password)) missing.push("numerals");
  if (!/[^a-zA-Z0-9]/.test(password)) missing.push("symbols");
  return missing;
}

function getStrength(entropy, missingParts = []) {

  const missingMsg = missingParts.length ? ` the ${missingParts.join(", ")}` : "";
  if ((entropy < 40) && missingParts.length!==0)  return { label: `Weak : entropy score is ${entropy.toFixed(1)} it needs ${missingMsg}`, color: "red" };
  if ((entropy < 40) && missingParts.length===0) return { label: `Weak : entropy score is ${entropy.toFixed(1)} its too short`, color: "red" };
  if ((entropy < 60) && missingParts.length!==0) return { label: `Fair : entropy score is ${entropy.toFixed(1)} not bad but could use ${missingMsg}`, color: "orange" };
  if ((entropy < 60) && missingParts.length===0) return { label: `Fair : entropy score is ${entropy.toFixed(1)} not bad but its too short`, color: "orange" };
  if ((entropy < 80) && missingParts.length!==0) return { label: `Strong : entropy score is ${entropy.toFixed(1)} good but add ${missingMsg}`, color: "green" };
  if ((entropy < 80) && missingParts.length===0) return { label: `Strong : entropy score is ${entropy.toFixed(1)} good but it would better if it was longer`, color: "green" };
  return { label: `Very Strong : entropy score is ${entropy.toFixed(1)} `, color: "darkgreen" };
}

function injectMeter(input) {
  if (!input || input.dataset.pwMeterAttached === "1") return;
  input.dataset.pwMeterAttached = "1";

  const meter = document.createElement("div");
  meter.className = "password-meter";
  input.insertAdjacentElement("afterend", meter);

  const update = () => {
    const pwd = input.value || "";
    if (!pwd) {
      meter.textContent = "lets make a secure password";
      meter.style.color = "gray";
      return;
    }

    const entropy = calculateEntropy(pwd);
    const missing = getMissingParts(pwd);
    const { label, color } = getStrength(entropy, missing);

    
    let finalLabel = label;
    let finalColor = color;
    if (COMMON_PASSWORDS.has(pwd.toLowerCase())) {
      finalLabel = `Warning: this password appears in the most commonly used passwords, maybe add some characters`;
      finalColor = "red";
    }
    if (pwd=="ahmedmamlouk123") {
      finalLabel = `aandich essence`;
      finalColor = "blue";
    }

    meter.textContent = `${finalLabel}`;
    meter.style.color = finalColor;
  };

  input.addEventListener("input", update);
  input.addEventListener("change", update);
  update();
}

function attachToAllPasswordInputs() {
  document.querySelectorAll("input[type='password']").forEach(injectMeter);
}

attachToAllPasswordInputs();

try {
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type !== "childList") continue;
      m.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches && node.matches("input[type='password']")) {
          injectMeter(node);
        }
        if (node.querySelectorAll) {
          node.querySelectorAll("input[type='password']").forEach(injectMeter);
        }
      });
    }
  });
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    window.addEventListener("DOMContentLoaded", () => {
      attachToAllPasswordInputs();
      observer.observe(document.body, { childList: true, subtree: true });
    });
  }
} catch (e) {
  setInterval(attachToAllPasswordInputs, 1500);
}
