'use client';
import { useEffect } from 'react';
import markup from './markup';

export default function MenuPage() {
  useEffect(() => {
    const cart = [];
    const format = n => "Rp" + n.toLocaleString("id-ID");
    const parsePrice = t => Number(t.replace(/[^0-9]/g, ""));
    const cards = [...document.querySelectorAll(".menu-card")];
    const search = document.getElementById("menu-search");
    let category = "Semua";
    function render() {
      cards.forEach(c => c.hidden = !(category === "Semua" || c.querySelector(".category").textContent.includes(category)) || !c.querySelector("h3").textContent.toLowerCase().includes(search.value.toLowerCase()));
      const box = document.getElementById("cart-items");
      box.innerHTML = cart.length ? cart.map((i, n) => `<p>${i.name} - ${i.qty} × ${format(i.price)} <button type="button" data-remove="${n}" aria-label="Hapus ${i.name}">Hapus</button></p>`).join("") : "Keranjang kosong.";
      document.getElementById("cart-total").textContent = "Total: " + format(cart.reduce((a, i) => a + i.price * i.qty, 0)) + " · harga dummy";
    }
    search.addEventListener("input", render);
    document.getElementById("cart-items").addEventListener("click", e => { if (e.target.dataset.remove !== undefined) { cart.splice(Number(e.target.dataset.remove), 1); render(); } });
    const filters = [...document.querySelectorAll(".filter")];
    filters.forEach(link => link.addEventListener("click", event => {
      event.preventDefault(); const selected = link.dataset.filter; category = selected;
      filters.forEach(item => { const active = item === link; item.classList.toggle("active", active); if (active) item.setAttribute("aria-current", "true"); else item.removeAttribute("aria-current"); });
      render();
      if (selected !== "Semua") document.getElementById(selected.toLowerCase().replace(" ", "-")).scrollIntoView({ behavior: "smooth", block: "start" });
      else document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    }));
    const dialog = document.getElementById("customize"), status = document.querySelector(".cart-note"); let chosen;
    document.querySelectorAll(".add-item").forEach(button => button.addEventListener("click", () => { chosen = button.closest(".menu-card"); document.getElementById("dialog-product").textContent = chosen.querySelector("h3").textContent + " · harga dummy"; dialog.showModal(); }));
    dialog.addEventListener("close", () => { if (dialog.returnValue === "add" && chosen) { cart.push({ name: chosen.querySelector("h3").textContent, price: parsePrice(chosen.querySelector(".tag").textContent), qty: Math.max(1, Number(dialog.querySelector("input[type=number]").value) || 1) }); render(); status.hidden = false; setTimeout(() => status.hidden = true, 3500); } });
    const checkout = document.getElementById("checkout");
    document.getElementById("checkout-open").addEventListener("click", () => { if (!cart.length) { alert("Keranjang masih kosong."); return; } checkout.showModal(); });
    checkout.addEventListener("close", () => { if (checkout.returnValue === "confirm" && document.getElementById("buyer-name").reportValidity()) { alert("Pesanan demo tercatat di halaman ini saja. Tidak ada transaksi nyata."); cart.length = 0; render(); } });
    render();
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
