describe("Authentification", () => {
  it("doit connecter l'utilisateur avec des identifiants valides", () => {
    cy.login("yoann.edy@gmail.com", "123456Aa*");
    cy.visit("/dashboard");
  });
});
