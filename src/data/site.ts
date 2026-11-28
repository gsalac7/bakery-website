// ─── Edit your bakery details here. Everything on the site reads from this file. ───
export const site = {
  name: "Crumb & Co.",
  tagline: "Small-batch cookies, muffins, and banana bread, baked at home on weekends.",

  // Privacy: don't put your home address here. It's sent to customers after they order.
  pickupArea: "Your Town, ST",

  ordering: {
    cutoff: "Thursday at 8:00pm",            // last moment to order for the weekend
    pickupWindows: [                         // shown in the order form dropdown
      "Saturday 9:00am – 12:00pm",
      "Sunday 9:00am – 12:00pm",
    ],
    delivery: "", // e.g. "Free delivery within 3 miles on Saturdays". Leave "" if you don't deliver.
  },

  // How customers pay. Remove any you don't use. Leave url "" if there's no link.
  payments: [
    { name: "Venmo", detail: "@your-handle", url: "https://venmo.com/u/your-handle" },
    { name: "Zelle", detail: "you@example.com", url: "" },
    { name: "Cash", detail: "at pickup", url: "" },
  ],

  // Social links shown in the footer. Leave "" to hide.
  social: {
    instagram: "", // e.g. "https://instagram.com/yourbakery"
    facebook: "",
  },

  // Free account at https://formspree.io → create a form → paste the ID (the part after /f/).
  // Until this is set, the order form shows a "not connected" message instead of sending.
  formspreeId: "",

  // Cottage food notice. Many states require exact wording, so check "[your state] cottage food law".
  homeKitchenNotice:
    "Made in a home kitchen that is not inspected by the health department. Our kitchen also handles wheat, dairy, eggs, tree nuts, peanuts, and soy.",
};
