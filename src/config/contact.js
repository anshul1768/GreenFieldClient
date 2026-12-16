export const CONTACT = {
  phone: "919058321631",
  whatsapp: "919058321631",

  get phoneLink() {
    return `tel:+${this.phone}`;
  },

  get whatsappLink() {
    return `https://wa.me/${this.whatsapp}`;
  },
};