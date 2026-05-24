import React, { useState } from "react";

/* ─── tiny helpers ─── */
const SectionTitle = ({ children, color = "black", italic = false }) => (
  <h2
    className="section-title"
    style={{
      fontFamily: "'Oswald', sans-serif",
      fontWeight: 700,
      fontSize: "2rem",
      letterSpacing: "0.05em",
      textTransform: "uppercase",
      color,
      fontStyle: italic ? "italic" : "normal",
      margin: "0 0 10px 0",
      lineHeight: 1,
    }}
  >
    {children}
  </h2>
);

const Divider = () => (
  <div style={{ borderTop: "2px solid #111", margin: "8px 0" }} />
);

const Item = ({ name, price, desc, note }) => (
  <div style={{ marginBottom: 8 }}>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        gap: 6,
      }}
    >
      <span
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 500,
          fontSize: "0.88rem",
          textTransform: "uppercase",
          letterSpacing: "0.03em",
          flex: 1,
        }}
      >
        {name}
      </span>
      {price && (
        <span
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "0.85rem",
            whiteSpace: "nowrap",
          }}
        >
          {price}
        </span>
      )}
    </div>
    {desc && (
      <p
        style={{
          margin: "2px 0 0",
          fontSize: "0.75rem",
          fontStyle: "italic",
          color: "#444",
          lineHeight: 1.3,
        }}
      >
        {desc}
      </p>
    )}
    {note && (
      <p style={{ margin: "1px 0 0", fontSize: "0.7rem", color: "#666" }}>
        {note}
      </p>
    )}
  </div>
);

const TwoColItem = ({ name, price1, price2 }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 5,
    }}
  >
    <span
      style={{
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 500,
        fontSize: "0.85rem",
        textTransform: "uppercase",
        flex: 1,
      }}
    >
      {name}
    </span>
    <span
      style={{
        fontFamily: "'Oswald', sans-serif",
        fontSize: "0.82rem",
        whiteSpace: "nowrap",
        minWidth: 70,
        textAlign: "right",
      }}
    >
      {price1 && <span style={{ marginRight: 10 }}>{price1}</span>}
      {price2 && <span>{price2}</span>}
    </span>
  </div>
);

const MiniLabel = ({ children }) => (
  <p
    style={{
      fontFamily: "'Oswald', sans-serif",
      fontWeight: 600,
      fontSize: "0.7rem",
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      marginBottom: 4,
      color: "#111",
    }}
  >
    {children}
  </p>
);

/* ─── Cart sidebar ─── */
const Cart = ({ items, onRemove, onClose }) => {
  const total = items.reduce((s, i) => s + i.unitPrice, 0);
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: 320,
        height: "100vh",
        background: "#fdfaf3",
        borderLeft: "3px solid #111",
        display: "flex",
        flexDirection: "column",
        zIndex: 100,
        boxShadow: "-4px 0 20px rgba(0,0,0,0.15)",
      }}
    >
      <div
        style={{
          padding: "18px 20px",
          borderBottom: "2px solid #111",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "1.3rem",
            textTransform: "uppercase",
          }}
        >
          Your Order
        </span>
        <button
          onClick={onClose}
          style={{
            border: "none",
            background: "none",
            fontSize: "1.4rem",
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          ✕
        </button>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 20px" }}>
        {items.length === 0 ? (
          <p
            style={{
              fontStyle: "italic",
              color: "#888",
              marginTop: 20,
              textAlign: "center",
            }}
          >
            Your cart is empty
          </p>
        ) : (
          items.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: "1px solid #ddd",
              }}
            >
              <div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 500,
                    fontSize: "0.85rem",
                    textTransform: "uppercase",
                  }}
                >
                  {item.name}
                </p>
                {item.sub && (
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.72rem",
                      color: "#666",
                      fontStyle: "italic",
                    }}
                  >
                    {item.sub}
                  </p>
                )}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  ${item.unitPrice.toFixed(2)}
                </span>
                <button
                  onClick={() => onRemove(i)}
                  style={{
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                    color: "#999",
                    fontSize: "0.85rem",
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      {items.length > 0 && (
        <div style={{ padding: "16px 20px", borderTop: "2px solid #111" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              Total
            </span>
            <span
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontWeight: 700,
                fontSize: "1.1rem",
              }}
            >
              ${total.toFixed(2)}
            </span>
          </div>
          <button
            style={{
              width: "100%",
              background: "#111",
              color: "#f5f0e8",
              border: "none",
              padding: "12px",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "1rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              cursor: "pointer",
            }}
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
};

/* ─── Add to cart button ─── */
const AddBtn = ({ name, price, sub, onAdd }) => {
  const numPrice = parseFloat(String(price).replace(/[^0-9.]/g, "")) || 0;
  return (
    <button
      onClick={() => onAdd({ name, unitPrice: numPrice, sub })}
      style={{
        background: "none",
        border: "1px solid #111",
        padding: "3px 8px",
        fontFamily: "'Oswald', sans-serif",
        fontWeight: 600,
        fontSize: "0.65rem",
        textTransform: "uppercase",
        cursor: "pointer",
        letterSpacing: "0.06em",
        marginLeft: 6,
        transition: "all 0.15s",
      }}
      onMouseEnter={(e) => {
        e.target.style.background = "#111";
        e.target.style.color = "#f5f0e8";
      }}
      onMouseLeave={(e) => {
        e.target.style.background = "none";
        e.target.style.color = "#111";
      }}
    >
      + Add
    </button>
  );
};

/* ─── OrderItem: item row + add button ─── */
const OrderItem = ({ name, price, desc, note, sub, onAdd }) => (
  <div style={{ marginBottom: 8 }}>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 6,
      }}
    >
      <span
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontWeight: 500,
          fontSize: "0.88rem",
          textTransform: "uppercase",
          letterSpacing: "0.03em",
          flex: 1,
        }}
      >
        {name}
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {price && (
          <span
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "0.85rem",
              whiteSpace: "nowrap",
            }}
          >
            {price}
          </span>
        )}
        {price && <AddBtn name={name} price={price} sub={sub} onAdd={onAdd} />}
      </div>
    </div>
    {desc && (
      <p
        style={{
          margin: "2px 0 0",
          fontSize: "0.75rem",
          fontStyle: "italic",
          color: "#444",
          lineHeight: 1.3,
        }}
      >
        {desc}
      </p>
    )}
    {note && (
      <p style={{ margin: "1px 0 0", fontSize: "0.7rem", color: "#666" }}>
        {note}
      </p>
    )}
  </div>
);

/* ══════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════ */
export default function MenuPage() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  const addToCart = (item) => {
    setCart((c) => [...c, item]);
    setCartOpen(true);
  };
  const removeFromCart = (i) => setCart((c) => c.filter((_, idx) => idx !== i));

  const sections = [
    "Appetizers",
    "Soups",
    "Sides",
    "Salads",
    "Nachos",
    "Pizza",
    "House Pies",
    "Custom Pies",
    "Calzones",
    "From Jerusalem",
    "Today's Catch",
    "Pasta",
    "Burgers & Wraps",
    "Desserts",
    "Beverages",
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  const paper = {
    background: "#fdfaf3",
    border: "1px solid #d6cebc",
    padding: "20px 18px",
    marginBottom: 16,
  };

  return (
    <div
      className="paper-bg"
      style={{ minHeight: "100vh", paddingBottom: 60 }}
    >
      {/* ── sticky top bar ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "#111",
          color: "#f5f0e8",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          height: 52,
        }}
      >
        <span
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "1.1rem",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
          }}
        >
          Central Pizza Co.
        </span>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <a
            href="tel:5162749922"
            style={{
              color: "#f5f0e8",
              fontFamily: "'Oswald', sans-serif",
              fontSize: "0.8rem",
              textDecoration: "none",
              letterSpacing: "0.06em",
            }}
          >
            516-274-9922
          </a>
          <button
            onClick={() => setCartOpen((o) => !o)}
            style={{
              background: "#f5f0e8",
              color: "#111",
              border: "none",
              padding: "6px 14px",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 700,
              fontSize: "0.82rem",
              textTransform: "uppercase",
              cursor: "pointer",
              letterSpacing: "0.06em",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            🛒 Order ({cart.length})
          </button>
        </div>
      </div>

      {/* ── hero header ── */}
      <div
        style={{
          background: "#111",
          color: "#f5f0e8",
          textAlign: "center",
          padding: "36px 20px 28px",
          borderBottom: "4px solid #111",
        }}
      >
        {/* Pizza peel SVG */}
        <svg
          width="64"
          height="64"
          viewBox="0 0 100 100"
          style={{ marginBottom: 10, display: "block", margin: "0 auto 14px" }}
        >
          <circle cx="50" cy="42" r="30" fill="#f5f0e8" />
          <rect x="47" y="68" width="6" height="26" rx="3" fill="#f5f0e8" />
          <circle cx="50" cy="42" r="22" fill="none" stroke="#111" strokeWidth="2" />
          <line x1="50" y1="20" x2="50" y2="64" stroke="#111" strokeWidth="1.5" />
          <line x1="28" y1="42" x2="72" y2="42" stroke="#111" strokeWidth="1.5" />
        </svg>
        <div
          style={{
            fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
            fontSize: "3.4rem",
            letterSpacing: "0.18em",
            lineHeight: 1,
            textTransform: "uppercase",
          }}
        >
          Central
        </div>
        <div
          style={{
            fontFamily: "'Bebas Neue', 'Oswald', sans-serif",
            fontSize: "3.4rem",
            letterSpacing: "0.18em",
            lineHeight: 1,
          }}
        >
          Pizza Co.
        </div>
        <div
          style={{
            fontFamily: "'EB Garamond', serif",
            fontStyle: "italic",
            fontSize: "1rem",
            letterSpacing: "0.22em",
            marginTop: 8,
            opacity: 0.85,
          }}
        >
          Est. 2023
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 30,
            marginTop: 14,
            fontFamily: "'Oswald', sans-serif",
            fontSize: "0.85rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          <span>Five Towns</span>
          <span style={{ opacity: 0.4 }}>◆</span>
          <span>New York</span>
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: "'Oswald', sans-serif",
            fontSize: "0.82rem",
            opacity: 0.8,
          }}
        >
          808 Central Avenue, Cedarhurst NY 11516 &nbsp;|&nbsp;{" "}
          <a
            href="https://centralpizzaco.com"
            style={{ color: "#f5f0e8", textDecoration: "underline" }}
          >
            centralpizzaco.com
          </a>
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "1.05rem",
            letterSpacing: "0.1em",
          }}
        >
          516-2PIZZACO &nbsp;/&nbsp; 516-274-9922
        </div>
      </div>

      {/* ── section nav ── */}
      <div
        style={{
          background: "#f5f0e8",
          borderBottom: "2px solid #111",
          overflowX: "auto",
          whiteSpace: "nowrap",
          padding: "0 16px",
        }}
      >
        {sections.map((s) => (
          <button
            key={s}
            onClick={() => scrollTo(s.replace(/\s+/g, "-").toLowerCase())}
            style={{
              display: "inline-block",
              background: "none",
              border: "none",
              padding: "10px 14px",
              fontFamily: "'Oswald', sans-serif",
              fontWeight: 600,
              fontSize: "0.8rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              cursor: "pointer",
              color: "#111",
              borderBottom:
                activeSection ===
                s.replace(/\s+/g, "-").toLowerCase()
                  ? "3px solid #111"
                  : "3px solid transparent",
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* ── main content ── */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "24px 16px",
        }}
      >
        {/* ══ APPETIZERS ══ */}
        <div id="appetizers" style={paper}>
          <SectionTitle>Appetizers</SectionTitle>
          <Divider />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "4px 24px",
              marginTop: 10,
            }}
          >
            {[
              { name: "Mac N Cheese Balls", price: "$12", desc: "marinara dip" },
              { name: "Mozzarella Sticks", price: "$10" },
              { name: "Pretzel Nuggets", price: "$8", desc: "cheddar cheese dip" },
              { name: "Cauliflower Poppers", price: "$12", desc: "sweet chili and ranch dip" },
              { name: "Fried Ravioli", price: "$12", desc: "marinara dip" },
              { name: "Loaded Fries", price: "$12", desc: 'jalapeno, taco ground "meat", red onion, cheese sauce' },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
          </div>
        </div>

        {/* ══ SOUPS + SIDES (side by side) ══ */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div id="soups" style={{ ...paper, marginBottom: 0 }}>
            <SectionTitle>Soups</SectionTitle>
            <Divider />
            <div style={{ marginTop: 10 }}>
              {[
                { name: "French Onion", price: "$8" },
                { name: "Split Pea", price: "$7" },
                { name: "Vegetable", price: "$7" },
                { name: "Fagioli", price: "$8" },
                { name: "Mushroom & Barley", price: "$7" },
                { name: "Butternut Squash", price: "$8" },
              ].map((item) => (
                <OrderItem key={item.name} {...item} onAdd={addToCart} />
              ))}
            </div>
          </div>
          <div id="sides" style={{ ...paper, marginBottom: 0 }}>
            <SectionTitle>Sides</SectionTitle>
            <Divider />
            <div style={{ marginTop: 10 }}>
              {[
                { name: "Classic Fries", price: "$6" },
                { name: "Sweet Potato Fries", price: "$7" },
                { name: "Shoestring Fries", price: "$7", desc: "mix of spicy and classic" },
                { name: "Spicy Fries", price: "$6" },
                { name: "Onion Rings", price: "$8" },
                { name: "Garlic Knots", price: "$5" },
                { name: "Cheezy Fries", price: "$9" },
                { name: "Grilled Vegetables", price: "$10" },
              ].map((item) => (
                <OrderItem key={item.name} {...item} onAdd={addToCart} />
              ))}
            </div>
          </div>
        </div>

        {/* ══ SALADS ══ */}
        <div id="salads" style={paper}>
          <SectionTitle color="#2a7a2a">Salads</SectionTitle>
          <Divider />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "4px 24px",
              marginTop: 10,
            }}
          >
            {[
              { name: "Classic Caesar", price: "$13", desc: "garlic croutons, parmesan cheese" },
              { name: "Israeli", price: "$8", desc: "cucumber, tomato, red onion, parsley, fresh lemon" },
              { name: "Mediterranean", price: "$15", desc: "cucumber, cherry tomatoes, kalamata olive, chickpeas, garlic croutons, feta" },
              { name: "Sweet Potato", price: "$17", desc: "red onion, roasted red pepper, garlic croutons, feta, creamy balsamic dressing" },
              { name: "Crispy Avocado", price: "$17", desc: "guacamole, roasted corn, red onion, cherry tomato, tortilla strips, creamy ranch, bbq drizzle" },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
          </div>
          <div
            style={{
              borderTop: "1px dashed #aaa",
              marginTop: 10,
              paddingTop: 8,
              fontSize: "0.75rem",
              fontStyle: "italic",
              color: "#555",
            }}
          >
            Add: Light Vegetable Tuna +$7 &nbsp;|&nbsp; Pacific Grilled Salmon +$9 &nbsp;|&nbsp; Veggie Burger +$7 &nbsp;|&nbsp; Crispy Cauliflower +$6
          </div>
        </div>

        {/* ══ NACHOS ══ */}
        <div id="nachos" style={paper}>
          <SectionTitle>Nachos</SectionTitle>
          <Divider />
          <div style={{ marginTop: 10 }}>
            {[
              { name: "Nachos & Cheese", price: "$9" },
              { name: "Nachos & Guacamole", price: "$14" },
              { name: "Loaded Nachos", price: "$14", desc: 'jalapeno, cherry tomato, taco ground "meat", guacamole, red onion, cheddar cheese sauce' },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
            <p style={{ margin: "6px 0 0", fontSize: "0.75rem", fontStyle: "italic", color: "#555" }}>
              add salsa +$2
            </p>
          </div>
        </div>

        {/* ══ PIZZA ══ */}
        <div id="pizza" style={paper}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 2 }}>
            <SectionTitle>Pizza</SectionTitle>
            <span style={{ fontFamily: "'EB Garamond', serif", fontStyle: "italic", fontSize: "1.5rem", color: "#c00" }}>
              Pizza
            </span>
          </div>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "2px 24px", marginTop: 10 }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <MiniLabel>Item</MiniLabel>
                <div style={{ display: "flex", gap: 22 }}>
                  <MiniLabel>Slice</MiniLabel>
                  <MiniLabel>Pie</MiniLabel>
                </div>
              </div>
              {[
                { name: "Classic", s: "$3.75", p: "$23.95" },
                { name: "Sour Dough", s: "$4.50", p: "$34" },
                { name: "Sicilian", s: "$4.50", p: "$32" },
                { name: "Grandma", s: "$4.50", p: "$32" },
                { name: "Stuffed Cheese Crust", s: "$5.50", p: "$38" },
              ].map((item) => (
                <div key={item.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500, fontSize: "0.85rem", textTransform: "uppercase", flex: 1 }}>
                    {item.name}
                  </span>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.78rem", minWidth: 36, textAlign: "right" }}>{item.s}</span>
                    <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "0.82rem", minWidth: 36, textAlign: "right" }}>{item.p}</span>
                    <button
                      onClick={() => addToCart({ name: `${item.name} (Slice)`, unitPrice: parseFloat(item.s.replace("$", "")) })}
                      style={{ background: "none", border: "1px solid #111", padding: "2px 6px", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: "0.6rem", textTransform: "uppercase", cursor: "pointer", letterSpacing: "0.05em" }}
                      onMouseEnter={(e) => { e.target.style.background = "#111"; e.target.style.color = "#f5f0e8"; }}
                      onMouseLeave={(e) => { e.target.style.background = "none"; e.target.style.color = "#111"; }}
                    >
                      + Slice
                    </button>
                    <button
                      onClick={() => addToCart({ name: `${item.name} (Pie)`, unitPrice: parseFloat(item.p.replace("$", "")) })}
                      style={{ background: "none", border: "1px solid #111", padding: "2px 6px", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: "0.6rem", textTransform: "uppercase", cursor: "pointer", letterSpacing: "0.05em" }}
                      onMouseEnter={(e) => { e.target.style.background = "#111"; e.target.style.color = "#f5f0e8"; }}
                      onMouseLeave={(e) => { e.target.style.background = "none"; e.target.style.color = "#111"; }}
                    >
                      + Pie
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══ HOUSE SPECIALTY PIES ══ */}
        <div id="house-pies" style={paper}>
          <SectionTitle>House Specialty Pies</SectionTitle>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "4px 24px", marginTop: 10 }}>
            {[
              { name: "Caprese", s: "$5.5", p: "$36", desc: "fresh mozzarella, plum tomato, fresh garlic, pesto" },
              { name: "Sausage Pepper & Onions", s: "$5.5", p: "$38" },
              { name: "Roasted Broccoli, Spinach & Cheddar", s: "$5.5", p: "$36" },
              { name: "Pepperoni", s: "$6.5", p: "$34" },
              { name: "Eggplant Parm", s: "$5.5", p: "$34" },
              { name: "Buffalo Chicken Ranch", s: "$6.5", p: "$34" },
              { name: "Sweet Caramelized Onion", s: "$5.5", p: "$32" },
              { name: "4 Cheese White", s: "$6.5", p: "$34" },
              { name: "Mushroom & Roasted Garlic", s: "$5.5", p: "$34" },
              { name: "Roasted Vegetable", s: "$5.5", p: "$34", desc: "red pepper, caramelized onion, mushroom, broccoli" },
              { name: "Whole Wheat Roasted Vegetable (Cheeseless)", s: "$5.5", p: "$34", desc: "caramelized onion, roasted red pepper, mushroom, broccoli, roasted garlic" },
              { name: "Mac N Cheese", s: "$6.5", p: "$38" },
              { name: "Philly Cheesesteak", s: "$6.5", p: "$38", desc: "philly steak, caramelized onion, cheddar cheese sauce" },
            ].map((item) => (
              <div key={item.name} style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 4 }}>
                  <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500, fontSize: "0.84rem", textTransform: "uppercase", flex: 1 }}>
                    {item.name}
                  </span>
                  <div style={{ display: "flex", gap: 5, alignItems: "center", whiteSpace: "nowrap" }}>
                    <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.76rem" }}>{item.s}</span>
                    <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "0.8rem" }}>{item.p}</span>
                    <button
                      onClick={() => addToCart({ name: `${item.name} (Slice)`, unitPrice: parseFloat(item.s) })}
                      style={{ background: "none", border: "1px solid #111", padding: "2px 5px", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: "0.58rem", textTransform: "uppercase", cursor: "pointer" }}
                      onMouseEnter={(e) => { e.target.style.background = "#111"; e.target.style.color = "#f5f0e8"; }}
                      onMouseLeave={(e) => { e.target.style.background = "none"; e.target.style.color = "#111"; }}
                    >+S</button>
                    <button
                      onClick={() => addToCart({ name: `${item.name} (Pie)`, unitPrice: parseFloat(item.p.replace("$","")) })}
                      style={{ background: "none", border: "1px solid #111", padding: "2px 5px", fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: "0.58rem", textTransform: "uppercase", cursor: "pointer" }}
                      onMouseEnter={(e) => { e.target.style.background = "#111"; e.target.style.color = "#f5f0e8"; }}
                      onMouseLeave={(e) => { e.target.style.background = "none"; e.target.style.color = "#111"; }}
                    >+P</button>
                  </div>
                </div>
                {item.desc && <p style={{ margin: "2px 0 0", fontSize: "0.72rem", fontStyle: "italic", color: "#555", lineHeight: 1.3 }}>{item.desc}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* ══ CUSTOM PIES ══ */}
        <div id="custom-pies" style={paper}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
            <SectionTitle>Custom Pies</SectionTitle>
            <span style={{ fontFamily: "'EB Garamond', serif", fontStyle: "italic", fontSize: "1.1rem", color: "#555" }}>as Easy as…</span>
            <span style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "1rem", marginLeft: "auto" }}>$23.95</span>
          </div>
          <p style={{ fontFamily: "'EB Garamond', serif", fontStyle: "italic", fontSize: "0.78rem", color: "#666", margin: "2px 0 10px" }}>
            original crust, marinara, mozzarella
          </p>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px 30px", marginTop: 12 }}>
            <div>
              <MiniLabel>1. Crust</MiniLabel>
              {["Original", "Whole Wheat +$4", "Sour Dough +$8", "Sicilian +$8", "Grandma +$8", "Stuffed Crust +$12", "Gluten Free"].map(c => (
                <p key={c} style={{ margin: "2px 0", fontSize: "0.78rem" }}>{c}</p>
              ))}
            </div>
            <div>
              <MiniLabel>2. Sauces</MiniLabel>
              {["Marinara", "Vodka +$4", "White +$5", "Mac N Cheese +$6"].map(s => (
                <p key={s} style={{ margin: "2px 0", fontSize: "0.78rem" }}>{s}</p>
              ))}
            </div>
            <div>
              <MiniLabel>3. Toppings</MiniLabel>
              <p style={{ margin: "2px 0 4px", fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Vegetables +$4</p>
              <p style={{ margin: "2px 0", fontSize: "0.72rem", fontStyle: "italic", color: "#555" }}>classic, caramelized onion, fresh mozzarella, jalapeño, plum tomato, roasted corn, spicy pepperoncini, parmesan, ricotta</p>
              <p style={{ margin: "6px 0 4px", fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Cheese +$4</p>
              <p style={{ margin: "2px 0", fontSize: "0.72rem", fontStyle: "italic", color: "#555" }}>fresh mozzarella, kalamata olive, parmesan</p>
              <p style={{ margin: "6px 0 4px", fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Drizzles +$4</p>
              <p style={{ margin: "2px 0", fontSize: "0.72rem", fontStyle: "italic", color: "#555" }}>truffle, bbq, ranch, balsamic</p>
              <p style={{ margin: "6px 0 4px", fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Specialty +$8</p>
              <p style={{ margin: "2px 0", fontSize: "0.72rem", fontStyle: "italic", color: "#555" }}>bolognese, slow roasted tomato, sweet potato, avocado, breaded cauliflower, eggplant</p>
              <p style={{ margin: "6px 0 4px", fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Vegan Meats +$10</p>
              <p style={{ margin: "2px 0", fontSize: "0.72rem", fontStyle: "italic", color: "#555" }}>pepperoni, sausage, chicken, blackened chicken, taco meat, philly steak, veggie bacon</p>
              <p style={{ margin: "6px 0 4px", fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Pasta +$1</p>
              <p style={{ margin: "2px 0", fontSize: "0.72rem", fontStyle: "italic", color: "#555" }}>macaroni, ziti</p>
            </div>
          </div>
          <div style={{ marginTop: 14, textAlign: "center" }}>
            <button
              onClick={() => addToCart({ name: "Custom Pie (Base)", unitPrice: 23.95 })}
              style={{ background: "#111", color: "#f5f0e8", border: "none", padding: "10px 32px", fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.1em", cursor: "pointer" }}
            >
              + Add Custom Pie — $23.95
            </button>
          </div>
        </div>

        {/* ══ CALZONES ══ */}
        <div id="calzones" style={paper}>
          <SectionTitle>Calzones &amp; Specialties</SectionTitle>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "4px 24px", marginTop: 10 }}>
            {[
              { name: "4 Cheese", price: "$9" },
              { name: "Mushroom", price: "$10" },
              { name: "Roasted Vegetable", price: "$12" },
              { name: "Spinach & Broccoli", price: "$12" },
              { name: "Cheese Pretzel", price: "$9" },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
          </div>
        </div>

        {/* ══ FROM JERUSALEM ══ */}
        <div id="from-jerusalem" style={paper}>
          <SectionTitle>From Jerusalem</SectionTitle>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "4px 24px", marginTop: 10 }}>
            {[
              { name: "Falafel Plate", price: "$14", desc: "hummus, tahini, matbucha, Israeli salad, pickle, pita bread" },
              { name: "Shakshuka", price: "$16" },
              { name: "Falafel in Pita", price: "$8.50" },
              { name: "6 Falafel Balls w/ Tahini", price: "$5" },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
          </div>
        </div>

        {/* ══ TODAY'S CATCH ══ */}
        <div id="today's-catch" style={paper}>
          <SectionTitle>Today's Catch</SectionTitle>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "4px 24px", marginTop: 10 }}>
            {[
              { name: "Fish Tacos", price: "$16", desc: "choice of crispy sole or blackened salmon, served with a side of guss and salsa" },
              { name: "Pacific Grilled Salmon", price: "$21", desc: "served with roasted vegetables and spaghetti marinara" },
              { name: "Teriyaki Salmon", price: "$21", desc: "served with roasted vegetables and spaghetti marinara" },
              { name: "Fish N Chips", price: "$18", desc: "side of pickles & slaw" },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
          </div>
        </div>

        {/* ══ PASTA ══ */}
        <div id="pasta" style={paper}>
          <SectionTitle italic>Pasta &amp; Amore</SectionTitle>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "4px 24px", marginTop: 10 }}>
            {[
              { name: "Fettuccine Alfredo", price: "$13" },
              { name: "Penne Vodka", price: "$13" },
              { name: "Baked Ziti", price: "$13" },
              { name: "Mac N Cheese", price: "$12" },
              { name: "Eggplant Parm", price: "$15" },
              { name: "Vegan Chicken Parm", price: "$16" },
              { name: "Spaghetti Squash Parm", price: "$15" },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
          </div>
        </div>

        {/* ══ BURGERS & WRAPS ══ */}
        <div id="burgers-&-wraps" style={paper}>
          <SectionTitle>Burgers &amp; Wraps</SectionTitle>
          <p style={{ fontFamily: "'EB Garamond', serif", fontStyle: "italic", fontSize: "0.78rem", color: "#666", margin: "2px 0 6px" }}>
            served with pickles &amp; mayo · choice of cheese or whole wheat wrap
          </p>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "4px 24px", marginTop: 10 }}>
            {[
              { name: "Beyond Burger", price: "$15", desc: "lettuce, tomato, pickle, fresh onion", note: "add cheese +$3" },
              { name: "Vegan Chicken Parm Sandwich", price: "$15" },
              { name: "Grilled Salmon Caesar Wrap*", price: "$14" },
              { name: "Roasted Vegetable Wrap*", price: "$13" },
              { name: "Veggie Tuna Wrap*", price: "$14" },
              { name: "Avocado Toast", price: "$13" },
              { name: "Cheese Quesadilla*", price: "$10", note: "grilled veggies +$4 · vegan tuna +$6" },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
          </div>
        </div>

        {/* ══ DESSERTS ══ */}
        <div id="desserts" style={paper}>
          <SectionTitle>Desserts</SectionTitle>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "4px 24px", marginTop: 10 }}>
            {[
              { name: "NY Style Cheesecake", price: "$10" },
              { name: "Caramel Cheesecake", price: "$9" },
              { name: "Oreo Cookie Cheesecake", price: "$9" },
              { name: "Homemade Chocolate Chip Cookies", price: "$5" },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
          </div>
        </div>

        {/* ══ BEVERAGES ══ */}
        <div id="beverages" style={paper}>
          <SectionTitle>Beverages</SectionTitle>
          <Divider />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "4px 24px", marginTop: 10 }}>
            {[
              { name: "Bottled Water", price: "$2" },
              { name: "Soda", price: "$2.50", desc: "coke, diet coke, ginger ale, sprite, sprite zero" },
              { name: "Snapple", price: "$3.50" },
            ].map((item) => (
              <OrderItem key={item.name} {...item} onAdd={addToCart} />
            ))}
          </div>
        </div>

        {/* ══ CATERING CALLOUT ══ */}
        <div
          style={{
            ...paper,
            background: "#111",
            color: "#f5f0e8",
            textAlign: "center",
            padding: "30px 24px",
          }}
        >
          <p style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600, fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.2em", margin: "0 0 6px", opacity: 0.7 }}>
            Let Us Cater
          </p>
          <p style={{ fontFamily: "'Bebas Neue', 'Oswald', sans-serif", fontSize: "2.2rem", letterSpacing: "0.12em", margin: "0 0 8px" }}>
            Your Next Event
          </p>
          <p style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: "1.3rem", letterSpacing: "0.12em", margin: "0 0 4px" }}>
            516-2PIZZACO
          </p>
          <p style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.9rem", letterSpacing: "0.08em", opacity: 0.75, margin: 0 }}>
            516-274-9922 &nbsp;·&nbsp; centralpizzaco.com
          </p>
        </div>

        {/* ══ FOOTER ══ */}
        <div style={{ textAlign: "center", marginTop: 20, padding: "16px", borderTop: "2px solid #111" }}>
          <p style={{ fontFamily: "'Oswald', sans-serif", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", color: "#888", margin: 0 }}>
            808 Central Avenue · Cedarhurst NY 11516 · @CentralPizzaCo
          </p>
          <p style={{ fontFamily: "'EB Garamond', serif", fontStyle: "italic", fontSize: "0.75rem", color: "#aaa", margin: "4px 0 0" }}>
            Delivery available via Uber Eats, Grubhub, DoorDash
          </p>
        </div>
      </div>

      {/* ── cart overlay ── */}
      {cartOpen && (
        <>
          <div
            onClick={() => setCartOpen(false)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 99 }}
          />
          <Cart items={cart} onRemove={removeFromCart} onClose={() => setCartOpen(false)} />
        </>
      )}
    </div>
  );
}
