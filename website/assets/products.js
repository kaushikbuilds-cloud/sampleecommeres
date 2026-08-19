// Indigo Reliability - shared product catalog (vanilla JS, no build step)
// Used by index.html, shop.html, and product.html.
(function () {
  var SIZES_APPAREL = ["XS", "S", "M", "L", "XL"];
  var SIZES_SHOE = ["8", "9", "10", "11", "12"];
  var SIZES_ONE = ["One Size"];

  var PRODUCTS = [
    {
      id: "1",
      name: "Essential Linen Shirt",
      price: 85.0,
      category: "Tops",
      tags: ["new-arrivals"],
      rating: 4.6,
      reviewCount: 128,
      image: "https://lh3.googleusercontent.com/aida/AP1WRLuv_wDHO-j03g496tlcdgsX0gzkfTCIeX2aO5Wj138Jh7GbOhOMbbieOSV-bIKdNDwKG9bzfjLNkdg7sDnjRmdYHgHo9WcCu6BIMIM8gt5qLgzO9mTGfFbmzz2Dxh3jHkHQ0f6mBo6KSa4SasXdTfQVe9i8IrdLgHSBkvOj8RqS9Qo-be_YPuu_6l-nFelBHfpFBWNNSokmGkqZnKutVHVjZuseGesi0oZvOurR_vT6s2L1EW9w-QpkZb4",
      description: "Crafted from 100% organic European flax, this essential shirt offers unparalleled breathability and a reliably smooth drape. Designed with a relaxed fit for effortless styling, it's a foundational piece for any modern corporate or casual wardrobe. Pre-washed for a soft touch from day one.",
      sizes: SIZES_APPAREL,
      colors: [{ name: "Sand", hex: "#E5E0D8" }, { name: "Navy", hex: "#2C3E50" }, { name: "White", hex: "#FFFFFF" }]
    },
    {
      id: "2",
      name: "Tailored Wool Trousers",
      price: 110.0,
      category: "Bottoms",
      tags: ["best-sellers"],
      rating: 4.5,
      reviewCount: 84,
      image: "https://lh3.googleusercontent.com/aida/AP1WRLvdycwElZahUL4CdGdx_OcOKuJn76MRfTbdD8ymCqSuCse6FxEEry1BUA9qvXaBBpc18fbvHHah9MNgzoPJvBtEYwKpiwuhP7PTX_Widi-HAxW9wjfSl8Bq-MWA5eOmeZ-QtNdAv5BeZyDCtkY8Jb2W07nQ22SpgIIO5nL__11wwpvHIXffyaPRLDkYg0bUT7k68t48oPscJSGvjKjRrGvyyWeBTJzojMlwk2zBP-KKwSPIqFTTuBD0OPM",
      description: "High-waisted tailored trousers cut from a smooth wool-blend twill. A structured silhouette with a reliably crisp finish, designed for professional competence from the office to evening events.",
      sizes: SIZES_APPAREL,
      colors: [{ name: "Charcoal", hex: "#36454F" }, { name: "Black", hex: "#1A1A1A" }, { name: "Camel", hex: "#C19A6B" }]
    },
    {
      id: "3",
      name: "Premium Cotton Crewneck Tee",
      price: 45.0,
      category: "Tops",
      tags: ["best-sellers"],
      rating: 4.9,
      reviewCount: 312,
      image: "https://lh3.googleusercontent.com/aida/AEtjO1Uui_P7Kz7zct5lVYGWWvz36Si2zgz5NfTeu0heBQB6fon7iWJ-iFyE4qk3A2QN7TBi-G1PIKub1wHXUT2tpdICQtcSgGvZJ1fuo6kpeHpY0FQAKN8UZWugcrjhqY3K6wpnGaFSgld8RfOMSyirj6odkUvI5J91Q19oK0aYWinfn477AiwpjH3n8IoImumSHid5n-1ZNw0ENq3tgPYTnjHqlduzriQEbuF871xHKPpEkVAnWTlHD9dr26Q",
      description: "A premium heavyweight cotton t-shirt with a clean, minimalist silhouette. Soft-washed for immediate comfort and built to hold its shape wash after wash. The everyday staple that anchors any outfit.",
      sizes: SIZES_APPAREL,
      colors: [{ name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#1A1A1A" }, { name: "Heather Grey", hex: "#A8A9AD" }]
    },
    {
      id: "4",
      name: "Camel Wool-Blend Overcoat",
      price: 245.0,
      category: "Outerwear",
      tags: ["best-sellers"],
      rating: 4.7,
      reviewCount: 56,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqE_tnbDkEVXVPJuYeFS58u_yCkPxAwiNqpv50W89dMHniiAEl1tKWCfd3u5GESBxkXyYHuhN8g4q1XH2BICeOenE2d2qUjlDyKxulSDVP4Z1xAjAfZjX0FNPjdLRaxINTkBPeSDNgwgt4sG5fR7ojeIpVn7FxQqUmf9-YQmNwhCnK2WmegDSa-H6TSn66RA-I8HjSmJBDI8bAbjaOFWhIRjWcGLKLVWaeNtogvwW-nSvSPpFZcQwJ",
      description: "A camel wool-blend coat with a tailored silhouette. Warm, structured, and built for reliable everyday layering through the colder months. Fully lined with a two-button closure.",
      sizes: SIZES_APPAREL,
      colors: [{ name: "Camel", hex: "#C19A6B" }, { name: "Charcoal", hex: "#36454F" }]
    },
    {
      id: "5",
      name: "Printed Silk Scarf",
      price: 65.0,
      category: "Accessories",
      tags: ["new-arrivals"],
      rating: 4.4,
      reviewCount: 21,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4qRgsHb8D21mDMmrxdYPKOy3nIkApfgMytdDDliQQPYWf-Eavd8uZ5_wyqmC2zrKPO3Z90ODuKIVXePyNyh2rwwTUCE9qEKGpTS-FEVKBJXRfZanxJPYIeaM4PKkJRv9fMAcNhoijI956xyVqN9hFq7bTU38x7LVl0_QdS8HaZGaRmBcr1-aZx8yji--UqBagbQItOE8LGLHpaYm4FMW_b8G2TCDH3JHQ9FVq1tLydCdspbMY0Yql",
      description: "A delicate patterned silk scarf, finished with hand-rolled edges. An easy way to add a refined accent to any outfit, from tailored coats to simple tees.",
      sizes: SIZES_ONE,
      colors: [{ name: "Indigo Print", hex: "#3730A3" }, { name: "Ivory Print", hex: "#F3EFE7" }]
    },
    {
      id: "6",
      name: "Minimalist Leather Belt",
      price: 55.0,
      category: "Accessories",
      tags: ["best-sellers"],
      rating: 4.9,
      reviewCount: 189,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmc7GPtb2oB9s0cI_axPT4wMi1-4xlRrQ5hOyTSJDtr95ruOryqdCpM_hS8MGgXTS8I1Q-EH5FExRd0_WdUGKy-NthBdhxO2XL1dwONQcMqekOTjAZoo95mmXaBesS3H4kS_6CbXhPsQaQYA37jGWekKY3xtahMZt4AJlpzjJBsCpxpBVZ4wHhL0bbC7JyQcnxQjFSKQpxpd5Lzax2HZRaiwtjoyfviNlMeZ7Mib_L5PP8xVhwzEkp",
      description: "A classic black minimalist leather belt with a matte brushed-metal buckle. A durable, everyday staple built to last, full-grain leather that ages beautifully.",
      sizes: ["S/M", "L/XL"],
      colors: [{ name: "Black", hex: "#1A1A1A" }, { name: "Brown", hex: "#5B3A29" }]
    },
    {
      id: "7",
      name: "Heritage Denim Jacket",
      price: 135.0,
      category: "Outerwear",
      tags: ["new-arrivals"],
      rating: 4.6,
      reviewCount: 98,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2GgN43-T5_9vKaRgV7bP3wEKtTAc3paHFRXihkRcA5PHTo56v0jJnCxwYrlgtit5X5ko-DEgpDQSUbPYeE8B0RKhtV9BnDQcQPL8J-dlfJHjSElb5VdGGnFSRHdHNC4I6be5-dsza5gmOajIOwh5Ie4c_Yy1mRQeUY2vsVTYqOp6aL-nWejia6rVNRR9GxbXvCJ2-gcgoUtrTiZM1jfSYwQ2xVMD6nMppUx6cPUOffCjaaIy3hOIW",
      description: "A rigid-wash denim jacket built on a classic trucker silhouette. Reinforced stitching and antique brass hardware bring reliable, everyday durability to a timeless layer.",
      sizes: SIZES_APPAREL,
      colors: [{ name: "Indigo Wash", hex: "#3B4A6B" }, { name: "Black Wash", hex: "#22252B" }]
    },
    {
      id: "8",
      name: "Merino Wool Crewneck Sweater",
      price: 98.0,
      category: "Tops",
      tags: ["new-arrivals"],
      rating: 4.8,
      reviewCount: 73,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3_k7spYdATGgssIKu_GWJzZRLJrBI_vWI3iM6iiebHw9ehw-6Jghrl914LuaH-22A3SbJzgzY3PuK_E4RFfMsYh4U4M6EpiygwiD2SHVxRzzrtd9SpjY5KoNwJ2W2ma_21Uq8XcU3lvqxyd6xWN893Lqi2Wm4c8tIoE2yBb7HRUCaEN46Un62f3cn7_tBW97OlJsdQ3SPYan-h7i8OqQ03QTUu5bzSeprK4lnBNysV_MsDp3M7CRi",
      description: "A fine-gauge 100% merino wool sweater with a soft hand-feel and natural temperature regulation. Lightweight enough to layer, warm enough to wear alone.",
      sizes: SIZES_APPAREL,
      colors: [{ name: "Oatmeal", hex: "#D8CFC0" }, { name: "Forest", hex: "#33473B" }, { name: "Navy", hex: "#2C3E50" }]
    },
    {
      id: "9",
      name: "Relaxed Fit Chino Joggers",
      price: 75.0,
      category: "Bottoms",
      tags: [],
      rating: 4.3,
      reviewCount: 44,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAScmPrRwIntcxrmN8fK7AK6zG5r21-PYH0mGt0TPUNgHy58gc_zh_qVbwrocj7tWJ1s1WDYuhbwyTvezTaqESPXqGHI5RWrFqHNPZyaKK5UQ96qzmX5mbfs4BAqxoENEDvXnLTvmnxbHjTfADiU7wpqZMUEHZO_6TIlWFEUvL-cHGDWK1iNqsQzk1QlF9p1d6vrvfVYBElOFnZ-K_ZNJa7RHrwIi5dQERcBM9fKxvPn4CbI2DRdm1",
      description: "Garment-dyed cotton chino joggers with a tapered leg and elasticated cuffs. Smart enough for the studio, comfortable enough for the commute.",
      sizes: SIZES_APPAREL,
      colors: [{ name: "Stone", hex: "#C7BFAE" }, { name: "Black", hex: "#1A1A1A" }, { name: "Olive", hex: "#5D6B4C" }]
    },
    {
      id: "10",
      name: "Classic White Button-Down",
      price: 72.0,
      category: "Tops",
      tags: ["best-sellers"],
      rating: 4.7,
      reviewCount: 156,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPV8LYiouHDc-yE5lvC7TqHXAadBBoIVr-A3WGFz_22Jm6zVfYVhobbwIaR59a3GQ09VfaQi1-cx09NGtISbL-N66f6kYr0mVX1GtIATVS3ZzHQdIAH19VPn3P4GfMeCjnR-pX2zUC145AbBYXS1iGMZhXaeNNljbXriJ9j4OQFuCx1U9yD-4HPmeNyA_nXDZKJc44d7HuWDyOGzKyvs-cqVZRhHHr0Yw6oZ6njF1SzMgFRxQPH6vy",
      description: "A crisp, non-iron cotton poplin shirt cut for a tailored fit. Reliably sharp for the boardroom, easy enough to dress down on the weekend.",
      sizes: SIZES_APPAREL,
      colors: [{ name: "White", hex: "#FFFFFF" }, { name: "Sky Blue", hex: "#AFC7E0" }]
    },
    {
      id: "11",
      name: "Structured Canvas Tote Bag",
      price: 58.0,
      category: "Accessories",
      tags: ["new-arrivals"],
      rating: 4.5,
      reviewCount: 39,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATgD-y0VW8k_spgtrprA5XakAG3R0aI0MRe59sC55lvxH48QK8c17J37a9B0U28TsNQCml3WKuocq_rGgKU7NdyyAB_HWD-y4zajccDnON6_vHjOJoaZrBb5s9ePqXCbz5YgkKJ9PtW0IBydIcP0A-nA3Ks-qxYWkezfeClksDqLiCqYATb-xW2wFHsU0jtxVN8qebAjhTHjpSx4hFklLxyNM76_cu3bsXGA4aK5KNE3c-KvA6MQuF",
      description: "A heavyweight organic canvas tote with reinforced leather handles and an internal pocket. Structured enough to hold its shape, roomy enough for daily essentials.",
      sizes: SIZES_ONE,
      colors: [{ name: "Natural", hex: "#E5E0D8" }, { name: "Black", hex: "#1A1A1A" }]
    },
    {
      id: "12",
      name: "Everyday Leather Sneakers",
      price: 150.0,
      category: "Footwear",
      tags: ["best-sellers"],
      rating: 4.6,
      reviewCount: 112,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZYeS5d5UR250tl3h9gmwBQyuHXxe1GnX-HGrJrCeStXWC9AC842yMbD8Ad2TZOPKGnF-PWjgMMkQWOYTEysWDIzEMnGS0hpay--6O2sZRjjJMACVWmJUMAZA7QJ0hInvzd9d51wMy33xFfKjdt3xYd7a5brhszXu7K1kbiUvi-03OWSYByOVW1RXcTK0TWBcnLCb_gqGOWIYjPIQyzIyMD2JO54ZgCnpgnoEz2Jci92v25IlZSgEK",
      description: "Minimalist full-grain leather sneakers on a lightweight rubber sole. A reliable everyday shoe built with clean lines and a low-profile silhouette.",
      sizes: SIZES_SHOE,
      colors: [{ name: "White", hex: "#FFFFFF" }, { name: "Black", hex: "#1A1A1A" }]
    }
  ];

  function getAllProducts() { return PRODUCTS; }
  function getProductById(id) {
    return PRODUCTS.find(function (p) { return p.id === String(id); }) || null;
  }
  function getRelatedProducts(id, limit) {
    var p = getProductById(id);
    if (!p) return PRODUCTS.slice(0, limit || 4);
    var related = PRODUCTS.filter(function (x) {
      return x.id !== p.id && x.category === p.category;
    });
    if (related.length < (limit || 4)) {
      PRODUCTS.forEach(function (x) {
        if (x.id !== p.id && related.indexOf(x) === -1) related.push(x);
      });
    }
    return related.slice(0, limit || 4);
  }
  function getCategories() {
    var cats = [];
    PRODUCTS.forEach(function (p) { if (cats.indexOf(p.category) === -1) cats.push(p.category); });
    return cats;
  }

  window.PRODUCTS = PRODUCTS;
  window.getAllProducts = getAllProducts;
  window.getProductById = getProductById;
  window.getRelatedProducts = getRelatedProducts;
  window.getCategories = getCategories;
})();
