const TELEGRAM_ADMIN = "https://t.me/fifonemsg";

const pages = {
  vps: {
    title: "PRICE & LIST VPS",
    content:
`🌐𝗣𝗥𝗜𝗖𝗘 & 𝗟𝗜𝗦𝗧 𝗩𝗣𝗦 𝗗𝗢
━━━━━━━━━━━━━━━━━━━━━━
𝗛𝗔𝗥𝗚𝗔 𝗩𝗣𝗦 & 𝗦𝗣𝗘𝗞𝗡𝗬𝗔
━━━━━━━━━━━━━━━━━━━━━━
⭐️ VPS RAM 4 CORE 2 ; 5.000
⭐️ VPS RAM 8 CORE 4 ; 10.000
⭐️ VPS RAM 16 CORE 4 ; 15.000
⭐️ VPS RAM 16 CORE 8 ; 20.000
━━━━━━━━━━━━━━━━━━━━━━
⚙𝗕𝗘𝗡𝗙𝗜𝗧 𝗣𝗘𝗠𝗕𝗘𝗟𝗜𝗔𝗡
━━━━━━━━━━━━━━━━━━━━━━
⭐️ VPS PREMIUM DO
⭐️ FREE INSTALL PANEL
⭐️ FREE INSTALL PROTECT
⭐️ FREE SETTINGS NODES
⭐️ FREE SETTINGS EGG
⭐️ FREE SETTINGS ALLOCATION
⭐️ GARANSI ON 10 HARI
━━━━━━━━━━━━━━━━━━━━━━
𝗖𝗢𝗡𝗧𝗔𝗖 𝗧𝗘𝗟𝗘𝗚𝗥𝗔𝗠 𝗔𝗗𝗠𝗜𝗡
━━━━━━━━━━━━━━━━━━━━━━
t.me/fifonemsg`
  },
  panel: {
    title: "PRICE PANEL PTERODACTYL",
    content:
`Sale Panel Pterodactyl 🔍
-# Price Panel Privat
🎤 5Gb : 5.000
🎤 6Gb : 6.000
🎤 7Gb : 7.000
🎤 8Gb : 8.000
🎤 9Gb : 9.000
🎤 10Gb : 10.000
🎤 Unlimited : 11.000

-# Benefit Pembelian
🔒 Server Privat
🔒 No Lag Server
🔒 Protect Panel On
🔒 No Colong Sender
🔒 Panel Aktif 30h
🔒 Garansi 20H
🔒 Vps R16C8

Contac Me :
@fiffxxyz | @fifganteng`
  },
  bot: {
    title: "BOT SYSTEM",
    content:
`🤖 BOT SYSTEM — CUSTOM BUILD
━━━━━━━━━━━━━━━━━━━━━━
Need a Telegram / WhatsApp bot?
Admin can build ANY type of bot:
• Store bot • Auto-reply • Payment flow
• Group tools • Panel tools • Custom features

⚡ Fast delivery • Clean code • Elite style
━━━━━━━━━━━━━━━━━━━━━━
Contact Admin:
t.me/fifonemsg`
  }
};

function openTelegram(){
  window.open(TELEGRAM_ADMIN, "_blank");
}

function scrollToSection(id){
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function goPage(key){
  const page = pages[key];
  if (!page) return;

  // hide normal sections
  document.querySelector(".hero").style.display = "none";
  document.querySelector("#services").style.display = "none";
  document.querySelector("#about").style.display = "none";
  document.querySelector("#contact").style.display = "none";

  // show page
  document.querySelector("#page").style.display = "block";
  document.querySelector("#pageTitle").textContent = page.title;
  document.querySelector("#pageContent").textContent = page.content;

  // jump to page area
  document.querySelector("#page").scrollIntoView({ behavior: "smooth" });
}

function goHome(){
  document.querySelector(".hero").style.display = "block";
  document.querySelector("#services").style.display = "block";
  document.querySelector("#about").style.display = "block";
  document.querySelector("#contact").style.display = "block";
  document.querySelector("#page").style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function copyText(){
  const text = document.getElementById("pageContent").textContent;
  try{
    await navigator.clipboard.writeText(text);
    alert("✅ Copied!");
  }catch{
    // fallback
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    alert("✅ Copied!");
  }
}