"""
Kassen-Rechner eines Shops.

Warenkorb: 2 Kaffee (je 7.00) + 1 Käse (4.50) + 3 Brot (2.00) = 24.50 Zwischensumme
Regeln:    - 10 % Rabatt, wenn die Zwischensumme über 20.00 liegt
           - Treuepunkte: 150 Punkte -> 1.50 Abzug (1 Punkt = 0.01, max. 5.00 Abzug)

ERWARTETES korrektes Endergebnis:
    24.50 - 2.45 (10 % Rabatt) - 1.50 (Treuepunkte) = 20.55

Das Programm gibt aber etwas anderes aus. Nicht durch Lesen "finden" -
AUSFÜHREN und nach jedem Schritt Logs einbauen, um zu sehen, wo 24.50 nicht zu 20.55 wird.
"""

PRODUCTS = {
    "apple": 0.50,
    "bread": 2.00,
    "milk": 1.20,
    "cheese": 4.50,
    "coffee": 7.00,
}


def calculate_cart_total(cart):
    total = 0.0
    for item, quantity in cart.items():
        price = PRODUCTS[item]
        total += price * quantity
    return total


def apply_discount(total):
    # 10 % Rabatt, wenn die Bestellung über 20.00 liegt
    if total > 20:
        discount = total * 0.10
        discounted = total - discount
    return total


def apply_loyalty_points(total, points):
    # 1 Punkt = 0.01 Abzug, aber nie mehr als 5.00
    reduction = points / 100
    if reduction > 5:
        reduction = 5
    total = total - reduction
    return total


def checkout(cart, loyalty_points):
    subtotal = calculate_cart_total(cart)
    after_discount = apply_discount(subtotal)
    final_total = apply_loyalty_points(after_discount, loyalty_points)
    return final_total


if __name__ == "__main__":
    cart = {"coffee": 2, "cheese": 1, "bread": 3}
    final = checkout(cart, loyalty_points=150)
    print(f"Endbetrag: {final:.2f}")
    print("Erwartet:  20.55")
