// Indigo Reliability - shared cart module (vanilla JS, localStorage-backed)
(function () {
  var CART_KEY = "indigo_cart";

  function getCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function lineKey(id, variant) {
    var size = (variant && variant.size) || "";
    var color = (variant && variant.color) || "";
    return id + "|" + size + "|" + color;
  }

  // addToCart(id, name, price, image, qty, variant)
  // variant is optional: { size: "M", color: "Sand" }
  // Backward compatible: existing call sites that omit variant keep working,
  // and lines are still merged by id (variant defaults to empty/empty).
  function addToCart(id, name, price, image, qty, variant) {
    qty = qty || 1;
    variant = variant || null;
    var cart = getCart();
    var key = lineKey(id, variant);
    var existing = cart.find(function (item) {
      return lineKey(item.id, item.variant) === key;
    });
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: id,
        name: name,
        price: Number(price),
        image: image,
        qty: qty,
        variant: variant
      });
    }
    saveCart(cart);
    updateCartBadge();
    return cart;
  }

  // removeFromCart(id, variant) - variant optional for backward compatibility.
  // If variant is omitted, removes the first matching line for that id.
  function removeFromCart(id, variant) {
    var cart = getCart();
    if (variant === undefined) {
      cart = cart.filter(function (item) { return item.id !== id; });
    } else {
      var key = lineKey(id, variant);
      cart = cart.filter(function (item) { return lineKey(item.id, item.variant) !== key; });
    }
    saveCart(cart);
    updateCartBadge();
    return cart;
  }

  function updateCartItemQty(id, qty, variant) {
    var cart = getCart();
    var key = lineKey(id, variant);
    var item = cart.find(function (i) { return lineKey(i.id, i.variant) === key; });
    if (item) {
      item.qty = Math.max(1, qty);
      saveCart(cart);
      updateCartBadge();
    }
    return cart;
  }

  function clearCart() {
    saveCart([]);
    updateCartBadge();
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function getCartTotal() {
    return getCart().reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
  }

  function updateCartBadge() {
    // Find header cart / shopping_bag icon buttons (Material Symbols icon text "shopping_bag")
    var icons = document.querySelectorAll(".material-symbols-outlined");
    var count = getCartCount();
    icons.forEach(function (icon) {
      var label = (icon.textContent || "").trim();
      if (label === "shopping_bag") {
        var btn = icon.closest("button") || icon.closest("a") || icon.parentElement;
        if (!btn) return;
        if (getComputedStyle(btn).position === "static") {
          btn.style.position = "relative";
        }
        var badge = btn.querySelector(".cart-badge");
        if (!badge) {
          badge = document.createElement("span");
          badge.className =
            "cart-badge absolute -top-1 -right-1 bg-error text-on-error text-[10px] font-bold rounded-full min-w-[16px] h-4 px-1 flex items-center justify-center leading-none";
          btn.appendChild(badge);
        }
        if (count > 0) {
          badge.textContent = String(count);
          badge.style.display = "flex";
        } else {
          badge.style.display = "none";
        }
      }
    });
  }

  // Expose globally
  window.getCart = getCart;
  window.addToCart = addToCart;
  window.removeFromCart = removeFromCart;
  window.updateCartItemQty = updateCartItemQty;
  window.clearCart = clearCart;
  window.getCartCount = getCartCount;
  window.getCartTotal = getCartTotal;
  window.updateCartBadge = updateCartBadge;
  window.cartLineKey = lineKey;

  document.addEventListener("DOMContentLoaded", updateCartBadge);
})();
