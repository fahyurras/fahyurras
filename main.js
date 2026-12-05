"use strict";
document.addEventListener('DOMContentLoaded', () => {
  const text = "Hai, aku Fahreza Yurian Rastafara. Orang-orang memanggil aku Ejak. Aku adalah anak teknik informatika asal Lampung, Indonesia."; let index = 0;
  function typingText() {
    if (document.getElementById('typing-text') && index <= text.length) {
      document.getElementById('typing-text').textContent = text.substring(0, index);
      index++;
      setTimeout(typingText, 50);
    } else { document.getElementById('cursor').style = "display: none;"; }
  }
  typingText();
  
  if (document.getElementById('year')) document.getElementById('year').textContent = new Date().getFullYear();
});