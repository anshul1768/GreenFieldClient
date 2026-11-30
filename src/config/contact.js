export const CONTACT = {
  phone: "919999999999",
  whatsapp: "919999999999",

  get phoneLink() {
    return `tel:+${this.phone}`;
  },

  get whatsappLink() {
    return `https://wa.me/${this.whatsapp}`;
  },
};