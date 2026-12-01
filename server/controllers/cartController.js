// Cart is stored in browser localStorage in this starter.
// A persistent MongoDB cart can be added as an extension.
export const cartInfo = (req, res) => {
  res.json({ message: "Cart is managed by the authenticated React client in this starter." });
};
