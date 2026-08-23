import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./BeautyAssistant.css";

/* =========================================================
   DRESS COLORS
========================================================= */

const dressColors = [
  { name: "Ruby Red", hex: "#9B111E" },
  { name: "Crimson", hex: "#DC143C" },
  { name: "Cherry Red", hex: "#D2042D" },
  { name: "Wine", hex: "#722F37" },
  { name: "Burgundy", hex: "#800020" },
  { name: "Maroon", hex: "#800000" },

  { name: "Rose Pink", hex: "#FF66B3" },
  { name: "Hot Pink", hex: "#FF1493" },
  { name: "Blush Pink", hex: "#FFB6C1" },
  { name: "Baby Pink", hex: "#F4C2C2" },
  { name: "Dusty Pink", hex: "#DCAE96" },
  { name: "Mauve", hex: "#E0B0FF" },
  { name: "Fuchsia", hex: "#FF00FF" },
  { name: "Deep Pink", hex: "#FF1493" },
  { name: "Rose Gold", hex: "#B76E79" },
  { name: "Peach Pink", hex: "#FFDAB9" },
  { name: "Dusty Rose", hex: "#C08081" },

  { name: "Coral", hex: "#FF7F50" },
  { name: "Peach", hex: "#FFCBA4" },
  { name: "Nude", hex: "#E3BC9A" },
  { name: "Terracotta", hex: "#E2725B" },
  { name: "Orange", hex: "#FF8C00" },
  { name: "Burnt Orange", hex: "#CC5500" },

  { name: "Yellow", hex: "#FFD700" },
  { name: "Mustard", hex: "#FFDB58" },
  { name: "Lemon", hex: "#FFF44F" },
  { name: "Cream", hex: "#FFFDD0" },
  { name: "Ivory", hex: "#FFFFF0" },
  { name: "White", hex: "#FFFFFF" },

  { name: "Black", hex: "#111111" },
  { name: "Charcoal", hex: "#36454F" },
  { name: "Grey", hex: "#808080" },
  { name: "Silver", hex: "#C0C0C0" },

  { name: "Gold", hex: "#D4AF37" },
  { name: "Champagne", hex: "#F7E7CE" },
  { name: "Beige", hex: "#F5F5DC" },
  { name: "Camel", hex: "#C19A6B" },
  { name: "Brown", hex: "#8B4513" },
  { name: "Chocolate", hex: "#7B3F00" },
  { name: "Coffee", hex: "#6F4E37" },

  { name: "Navy Blue", hex: "#000080" },
  { name: "Royal Blue", hex: "#4169E1" },
  { name: "Sky Blue", hex: "#87CEEB" },
  { name: "Baby Blue", hex: "#89CFF0" },
  { name: "Powder Blue", hex: "#B0E0E6" },
  { name: "Teal", hex: "#008080" },
  { name: "Turquoise", hex: "#40E0D0" },
  { name: "Cyan", hex: "#00FFFF" },

  { name: "Emerald", hex: "#50C878" },
  { name: "Forest Green", hex: "#228B22" },
  { name: "Olive", hex: "#808000" },
  { name: "Mint Green", hex: "#98FF98" },
  { name: "Sage Green", hex: "#9CAF88" },
  { name: "Lime Green", hex: "#32CD32" },

  { name: "Lavender", hex: "#E6E6FA" },
  { name: "Purple", hex: "#800080" },
  { name: "Violet", hex: "#8F00FF" },
  { name: "Plum", hex: "#673147" },
  { name: "Lilac", hex: "#C8A2C8" },
  { name: "Magenta", hex: "#C71585" },
  { name: "Deep Purple", hex: "#301934" },
];

/* =========================================================
   FIVE OPTIONS
========================================================= */

const options = [
  {
    id: 1,
    title: "Occasion",
    subtitle: "What is your makeup look for?",
    icon: "💍",
  },
  {
    id: 2,
    title: "Dress Color",
    subtitle: "Choose the color of your outfit",
    icon: "👗",
  },
  {
    id: 3,
    title: "Skin Type",
    subtitle: "Tell us about your skin",
    icon: "💧",
  },
  {
    id: 4,
    title: "Skin Tone",
    subtitle: "Choose your natural skin tone",
    icon: "🎨",
  },
  {
    id: 5,
    title: "Lip Type",
    subtitle: "Choose your lip shape",
    icon: "💋",
  },
];

/* =========================================================
   SKIN TYPE
========================================================= */

const skinTypes = [
  {
    name: "Oily",
    icon: "💧",
    text: "More shine & oil",
  },
  {
    name: "Dry",
    icon: "🌸",
    text: "Needs moisture",
  },
  {
    name: "Combination",
    icon: "✨",
    text: "Oily + dry areas",
  },
];

/* =========================================================
   SKIN TONE
========================================================= */

const skinTones = [
  {
    name: "Light Tone",
    hex: "#F3D2B3",
  },
  {
    name: "Medium Tone",
    hex: "#C98F68",
  },
  {
    name: "Dark Tone",
    hex: "#7A4935",
  },
];

/* =========================================================
   LIP TYPE
========================================================= */

const lipTypes = [
  {
    name: "Small Lips",
    icon: "💋",
  },
  {
    name: "Large Lips",
    icon: "💄",
  },
  {
    name: "Plumpy Lips",
    icon: "💗",
  },
];

/* =========================================================
   OCCASIONS
========================================================= */

const occasions = [
  {
    name: "Wedding",
    icon: "💍",
    text: "Elegant & glamorous",
  },
  {
    name: "Party",
    icon: "✨",
    text: "Bold & beautiful",
  },
  {
    name: "Office",
    icon: "💼",
    text: "Soft & professional",
  },
];

/* =========================================================
   RECOMMENDATIONS
========================================================= */

const recommendations = {
  Wedding: {
    lipstick: {
      name: "Ruby Red",
      color: "#9B111E",
      text: "A rich rosy-red shade for an elegant bridal finish.",
    },
    blush: {
      name: "Soft Rose",
      color: "#D96C8A",
      text: "Soft rose adds a fresh and graceful glow.",
    },
  },

  Party: {
    lipstick: {
      name: "Berry Pink",
      color: "#B03060",
      text: "Berry pink gives your party look a glamorous touch.",
    },
    blush: {
      name: "Peach Pink",
      color: "#FF9A9E",
      text: "Peach pink keeps the look fresh and lively.",
    },
  },

  Office: {
    lipstick: {
      name: "Nude Rose",
      color: "#B76E79",
      text: "A soft nude rose looks professional and elegant.",
    },
    blush: {
      name: "Natural Peach",
      color: "#E8A07A",
      text: "Natural peach gives a subtle everyday flush.",
    },
  },
};

/* =========================================================
   COMPONENT
========================================================= */

function BeautyAssistant() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");

  const [openStep, setOpenStep] = useState(1);

  const [occasion, setOccasion] = useState("");

  const [searchColor, setSearchColor] = useState("");

  const [dressColor, setDressColor] = useState(null);

  const [skinType, setSkinType] = useState("");

  const [skinTone, setSkinTone] = useState("");

  const [lipType, setLipType] = useState("");

  const [products, setProducts] = useState([]);

  const [showRecommendations, setShowRecommendations] =
    useState(false);

  const [loadingProducts, setLoadingProducts] =
    useState(false);

  const [cartLoading, setCartLoading] = useState(null);

  const [message, setMessage] = useState("");

  /* =======================================================
     LOAD USER
  ======================================================= */

  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await API.get(
          "/api/users/profile"
        );

        const user =
          response?.data?.user ||
          response?.data?.data ||
          response?.data;

        setUserName(
          user?.name ||
            user?.full_name ||
            ""
        );
      } catch {
        console.log(
          "Profile not available"
        );
      }
    };

    loadUser();
  }, []);

  /* =======================================================
     LOAD PRODUCTS
  ======================================================= */

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoadingProducts(true);

        const response = await API.get(
          "/api/products"
        );

        const data =
          response?.data?.products ||
          response?.data?.data ||
          response?.data;

        setProducts(
          Array.isArray(data)
            ? data
            : []
        );
      } catch (error) {
        console.error(
          "Products error:",
          error
        );
      } finally {
        setLoadingProducts(false);
      }
    };

    loadProducts();
  }, []);

  /* =======================================================
     COLOR SEARCH
  ======================================================= */

  const filteredColors = useMemo(() => {
    const value =
      searchColor
        .trim()
        .toLowerCase();

    if (!value) return [];

    return dressColors
      .filter((color) =>
        color.name
          .toLowerCase()
          .includes(value)
      )
      .slice(0, 8);
  }, [searchColor]);

  /* =======================================================
     COMPLETED STEPS
  ======================================================= */

  const completedSteps = [
    occasion,
    dressColor,
    skinType,
    skinTone,
    lipType,
  ].filter(Boolean).length;

  /* =======================================================
     OPEN STEP
  ======================================================= */

  const toggleStep = (step) => {
    setOpenStep(
      openStep === step
        ? null
        : step
    );
  };

  /* =======================================================
     STEP COMPLETE
  ======================================================= */

  const nextStep = (step) => {
    setOpenStep(step + 1);
  };

  /* =======================================================
     PRODUCT IMAGE
  ======================================================= */

  const getImageUrl = (image) => {
    if (!image) {
      return "/placeholder.png";
    }

    const value =
      String(image).trim();

    if (
      value.startsWith("http://") ||
      value.startsWith("https://")
    ) {
      return value;
    }

    if (
      value.startsWith(
        "/uploads/"
      )
    ) {
      return `http://localhost:3000${value}`;
    }

    if (
      value.startsWith("uploads/")
    ) {
      return `http://localhost:3000/${value}`;
    }

    if (value.startsWith("/")) {
      return `http://localhost:3000${value}`;
    }

    return `http://localhost:3000/uploads/${value}`;
  };

  /* =======================================================
     CATEGORY
  ======================================================= */

  const getCategory = (product) => {
    return (
      product?.category ||
      product?.category_name ||
      product?.type ||
      ""
    )
      .toString()
      .toLowerCase();
  };

  /* =======================================================
     FIND PRODUCT
  ======================================================= */

  const findProduct = (type) => {
    const keywords = {
      lipstick: [
        "lipstick",
        "lip",
      ],
      blush: [
        "blush",
      ],
      foundation: [
        "foundation",
        "base",
      ],
    };

    const words =
      keywords[type] || [];

    const categoryProduct =
      products.find((product) => {
        const category =
          getCategory(product);

        return words.some((word) =>
          category.includes(word)
        );
      });

    if (categoryProduct) {
      return categoryProduct;
    }

    return (
      products.find((product) => {
        const name =
          String(
            product?.name || ""
          ).toLowerCase();

        return words.some((word) =>
          name.includes(word)
        );
      }) || null
    );
  };

  /* =======================================================
     RECOMMENDATIONS
  ======================================================= */

  const lipstickRecommendation = () => {
    if (
      lipType === "Small Lips"
    ) {
      return {
        name: "Soft Rose",
        color: "#C96B83",
        text:
          "A soft rose shade creates a naturally defined look.",
      };
    }

    if (
      lipType === "Plumpy Lips"
    ) {
      return {
        name: "Berry Rose",
        color: "#B23A5A",
        text:
          "Berry rose adds definition to plumpy lips.",
      };
    }

    return (
      recommendations[
        occasion
      ]?.lipstick || {
        name: "Rose Nude",
        color: "#B76E79",
        text:
          "A soft rose shade creates a balanced look.",
      }
    );
  };

  const foundationRecommendation =
    () => {
      if (
        skinTone === "Light Tone"
      ) {
        return {
          name: "Light Beige",
          color: "#E8C4A8",
          text:
            "A light beige tone gives a soft natural finish.",
        };
      }

      if (
        skinTone === "Dark Tone"
      ) {
        return {
          name: "Deep Warm Beige",
          color: "#8A573E",
          text:
            "A deeper warm beige creates an even natural finish.",
        };
      }

      return {
        name: "Natural Beige",
        color: "#C99A6B",
        text:
          "A natural beige gives a balanced finish.",
      };
    };

  const currentRecommendation = {
    lipstick:
      lipstickRecommendation(),

    blush:
      recommendations[
        occasion
      ]?.blush || {
        name: "Soft Rose",
        color: "#D96C8A",
        text:
          "A soft rose blush gives a fresh glow.",
      },

    foundation:
      foundationRecommendation(),
  };

  /* =======================================================
     CAN SHOW AI
  ======================================================= */

  const canRecommend =
    occasion &&
    dressColor &&
    skinType &&
    skinTone &&
    lipType;

  /* =======================================================
     ADD TO CART
  ======================================================= */

  const addToCart = async (
    product
  ) => {
    if (!product?.id) {
      setMessage(
        "Product is not available."
      );
      return;
    }

    const token =
      localStorage.getItem(
        "token"
      ) ||
      localStorage.getItem(
        "authToken"
      );

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setCartLoading(
        product.id
      );

      setMessage("");

      await API.post(
        "/api/cart",
        {
          product_id:
            Number(product.id),
          quantity: 1,
        }
      );

      setMessage(
        `${product.name} added to cart successfully 💗`
      );
    } catch (error) {
      console.error(
        "Cart error:",
        error
      );

      setMessage(
        error?.response?.data
          ?.message ||
          "Could not add product to cart."
      );
    } finally {
      setCartLoading(null);
    }
  };

  /* =======================================================
     ALL PRODUCTS
  ======================================================= */

  const recommendedProducts = [
    {
      type: "lipstick",
      title: "Lipstick",
      icon: "💄",
      recommendation:
        currentRecommendation.lipstick,
      product:
        findProduct(
          "lipstick"
        ),
    },
    {
      type: "blush",
      title: "Blush",
      icon: "🌸",
      recommendation:
        currentRecommendation.blush,
      product:
        findProduct("blush"),
    },
    {
      type: "foundation",
      title: "Foundation",
      icon: "✨",
      recommendation:
        currentRecommendation.foundation,
      product:
        findProduct(
          "foundation"
        ),
    },
  ];

  /* =======================================================
     ADD ALL
  ======================================================= */

  const addAllToCart =
    async () => {
      const token =
        localStorage.getItem(
          "token"
        ) ||
        localStorage.getItem(
          "authToken"
        );

      if (!token) {
        navigate("/login");
        return;
      }

      const available =
        recommendedProducts.filter(
          (item) =>
            item.product?.id
        );

      if (!available.length) {
        setMessage(
          "No recommended products available."
        );
        return;
      }

      try {
        setCartLoading("all");

        setMessage("");

        let count = 0;

        for (
          const item of available
        ) {
          try {
            await API.post(
              "/api/cart",
              {
                product_id:
                  Number(
                    item.product.id
                  ),
                quantity: 1,
              }
            );

            count++;
          } catch (error) {
            console.error(
              error
            );
          }
        }

        setMessage(
          `${count} recommended product(s) added to cart successfully 💗`
        );
      } finally {
        setCartLoading(null);
      }
    };

  /* =======================================================
     RESET
  ======================================================= */

  const resetAssistant = () => {
    setOpenStep(1);
    setOccasion("");
    setSearchColor("");
    setDressColor(null);
    setSkinType("");
    setSkinTone("");
    setLipType("");
    setShowRecommendations(
      false
    );
    setMessage("");
  };

  /* =======================================================
     OPTION SUMMARY
  ======================================================= */

  const summary = {
    1: occasion,
    2: dressColor?.name,
    3: skinType,
    4: skinTone,
    5: lipType,
  };

  /* =======================================================
     RENDER STEP CONTENT
  ======================================================= */

  const renderStepContent = (
    step
  ) => {
    if (step === 1) {
      return (
        <div className="step-options">

          {occasions.map(
            (item) => (
              <button
                key={
                  item.name
                }
                type="button"
                className={`choice-card ${
                  occasion ===
                  item.name
                    ? "selected"
                    : ""
                }`}
                onClick={() => {
                  setOccasion(
                    item.name
                  );
                  setShowRecommendations(
                    false
                  );
                  nextStep(1);
                }}
              >
                <span className="choice-icon">
                  {item.icon}
                </span>

                <span className="choice-text">
                  <strong>
                    {item.name}
                  </strong>
                  <small>
                    {item.text}
                  </small>
                </span>

                <span className="choice-check">
                  {occasion ===
                  item.name
                    ? "✓"
                    : "›"}
                </span>
              </button>
            )
          )}

        </div>
      );
    }

    if (step === 2) {
      return (
        <div className="color-picker-content">

          <div className="color-search">

            <span>⌕</span>

            <input
              value={
                searchColor
              }
              onChange={(e) =>
                setSearchColor(
                  e.target.value
                )
              }
              placeholder="Search green, blue, pink..."
            />

            {searchColor && (
              <button
                type="button"
                onClick={() =>
                  setSearchColor(
                    ""
                  )
                }
              >
                ×
              </button>
            )}

          </div>

          {!searchColor && (
            <p className="search-hint">
              Try searching{" "}
              <b>green</b>,{" "}
              <b>blue</b>,{" "}
              <b>pink</b>,{" "}
              <b>red</b> or{" "}
              <b>purple</b>.
            </p>
          )}

          {filteredColors.length >
            0 && (
            <div className="color-results">

              {filteredColors.map(
                (color) => (
                  <button
                    key={
                      color.name
                    }
                    type="button"
                    className={`color-result ${
                      dressColor?.name ===
                      color.name
                        ? "selected"
                        : ""
                    }`}
                    onClick={() => {
                      setDressColor(
                        color
                      );
                      setSearchColor(
                        ""
                      );
                      setShowRecommendations(
                        false
                      );
                      nextStep(2);
                    }}
                  >

                    <span
                      className="color-dot"
                      style={{
                        backgroundColor:
                          color.hex,
                      }}
                    />

                    <span>
                      {
                        color.name
                      }
                    </span>

                    {dressColor?.name ===
                      color.name && (
                      <b>✓</b>
                    )}

                  </button>
                )
              )}

            </div>
          )}

          {searchColor &&
            !filteredColors.length && (
              <div className="empty-search">
                🌸
                <strong>
                  No shade found
                </strong>
                <span>
                  Try another color.
                </span>
              </div>
            )}

        </div>
      );
    }

    if (step === 3) {
      return (
        <div className="step-options">

          {skinTypes.map(
            (item) => (
              <button
                key={
                  item.name
                }
                type="button"
                className={`choice-card ${
                  skinType ===
                  item.name
                    ? "selected"
                    : ""
                }`}
                onClick={() => {
                  setSkinType(
                    item.name
                  );
                  setShowRecommendations(
                    false
                  );
                  nextStep(3);
                }}
              >

                <span className="choice-icon">
                  {item.icon}
                </span>

                <span className="choice-text">
                  <strong>
                    {item.name}
                  </strong>
                  <small>
                    {item.text}
                  </small>
                </span>

                <span className="choice-check">
                  {skinType ===
                  item.name
                    ? "✓"
                    : "›"}
                </span>

              </button>
            )
          )}

        </div>
      );
    }

    if (step === 4) {
      return (
        <div className="tone-options">

          {skinTones.map(
            (tone) => (
              <button
                key={
                  tone.name
                }
                type="button"
                className={`tone-card ${
                  skinTone ===
                  tone.name
                    ? "selected"
                    : ""
                }`}
                onClick={() => {
                  setSkinTone(
                    tone.name
                  );
                  setShowRecommendations(
                    false
                  );
                  nextStep(4);
                }}
              >

                <span
                  className="tone-swatch"
                  style={{
                    backgroundColor:
                      tone.hex,
                  }}
                />

                <strong>
                  {tone.name}
                </strong>

                {skinTone ===
                  tone.name && (
                  <span>
                    ✓
                  </span>
                )}

              </button>
            )
          )}

        </div>
      );
    }

    if (step === 5) {
      return (
        <div className="step-options">

          {lipTypes.map(
            (item) => (
              <button
                key={
                  item.name
                }
                type="button"
                className={`choice-card ${
                  lipType ===
                  item.name
                    ? "selected"
                    : ""
                }`}
                onClick={() => {
                  setLipType(
                    item.name
                  );
                  setShowRecommendations(
                    false
                  );
                }}
              >

                <span className="choice-icon">
                  {item.icon}
                </span>

                <span className="choice-text">
                  <strong>
                    {item.name}
                  </strong>
                  <small>
                    Perfect shade matching
                  </small>
                </span>

                <span className="choice-check">
                  {lipType ===
                  item.name
                    ? "✓"
                    : "›"}
                </span>

              </button>
            )
          )}

        </div>
      );
    }

    return null;
  };

  /* =======================================================
     MAIN
  ======================================================= */

  return (
    <div className="beauty-assistant-page">

      {/* ===================================================
          HERO
      =================================================== */}

      <section className="assistant-hero">

        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />

        <div className="hero-inner">

          <span className="ai-badge">
            ✨ AI BEAUTY ASSISTANT
          </span>

          <h1>
            Hello
            {userName
              ? ` ${userName}`
              : ""}
            <br />

            Find Your
            <span>
              {" "}
              Perfect Makeup
            </span>
          </h1>

          <p>
            Answer five simple
            questions and discover
            makeup products selected
            especially for your look.
          </p>

        </div>

      </section>

      {/* ===================================================
          MAIN
      =================================================== */}

      <main className="beauty-main">

        {/* TITLE */}

        <div className="wonder-title">

          <span>
            ✦ YOUR PERSONAL BEAUTY QUIZ ✦
          </span>

          <h2>
            WONDER FIVE
          </h2>

          <p>
            Five quick choices.
            One perfect beauty look.
          </p>

          <div className="progress-wrap">

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${
                    completedSteps * 20
                  }%`,
                }}
              />
            </div>

            <span>
              {completedSteps}/5
              completed
            </span>

          </div>

        </div>

        {/* =================================================
            FIVE OPTIONS
        ================================================= */}

        <div className="wonder-five">

          {options.map(
            (item) => {
              const isOpen =
                openStep ===
                item.id;

              const value =
                summary[item.id];

              return (
                <div
                  className={`quiz-step ${
                    isOpen
                      ? "open"
                      : ""
                  } ${
                    value
                      ? "completed"
                      : ""
                  }`}
                  key={item.id}
                >

                  {/* STEP HEADER */}

                  <button
                    type="button"
                    className="quiz-header"
                    onClick={() =>
                      toggleStep(
                        item.id
                      )
                    }
                  >

                    <span className="step-bubble">
                      {item.id}
                    </span>

                    <span className="quiz-icon">
                      {item.icon}
                    </span>

                    <span className="quiz-heading">

                      <strong>
                        {item.title}
                      </strong>

                      <small>
                        {value
                          ? value
                          : item.subtitle}
                      </small>

                    </span>

                    <span className="quiz-status">

                      {value ? (
                        <span className="selected-tick">
                          ✓
                        </span>
                      ) : (
                        <span className="arrow">
                          {isOpen
                            ? "⌃"
                            : "⌄"}
                        </span>
                      )}

                    </span>

                  </button>

                  {/* STEP CONTENT */}

                  {isOpen && (
                    <div className="quiz-body">
                      {renderStepContent(
                        item.id
                      )}
                    </div>
                  )}

                </div>
              );
            }
          )}

        </div>

        {/* =================================================
            AI BUTTON
        ================================================= */}

        {canRecommend && (
          <div className="ai-action">

            <button
              type="button"
              className="get-ai-btn"
              onClick={() => {
                setShowRecommendations(
                  true
                );

                setOpenStep(
                  null
                );

                setTimeout(() => {
                  document
                    .getElementById(
                      "ai-results"
                    )
                    ?.scrollIntoView({
                      behavior:
                        "smooth",
                      block:
                        "start",
                    });
                }, 100);
              }}
            >

              <span>
                ✨
              </span>

              <span>
                GET MY AI
                RECOMMENDATION
              </span>

              <span>
                →
              </span>

            </button>

            <p>
              Your answers are ready.
              Let AI find your best
              makeup match.
            </p>

          </div>
        )}

        {/* =================================================
            AI RESULTS
        ================================================= */}

        {showRecommendations &&
          canRecommend && (
            <section
              id="ai-results"
              className="ai-results"
            >

              {/* RESULT HEADER */}

              <div className="result-header">

                <span className="result-badge">
                  ✨ AI BEAUTY MATCH
                </span>

                <h2>
                  Your Perfect
                  <span>
                    {" "}
                    {occasion}
                  </span>{" "}
                  Look
                </h2>

                <p>
                  Matched for your{" "}
                  <b>
                    {dressColor.name}
                  </b>{" "}
                  dress,
                  <b>
                    {" "}
                    {skinType}
                  </b>{" "}
                  skin,
                  <b>
                    {" "}
                    {skinTone}
                  </b>{" "}
                  and{" "}
                  <b>
                    {lipType}
                  </b>
                  .
                </p>

              </div>

              {/* PRODUCTS */}

              {loadingProducts ? (
                <div className="products-loading">
                  <span>
                    ✨
                  </span>
                  Finding your
                  beauty products...
                </div>
              ) : (
                <div className="beauty-products">

                  {recommendedProducts.map(
                    (item) => {

                      const product =
                        item.product;

                      return (
                        <div
                          className="beauty-product-card"
                          key={
                            item.type
                          }
                        >

                          {/* CATEGORY */}

                          <div className="product-top">

                            <span className="product-type">
                              {item.icon}{" "}
                              {item.title}
                            </span>

                            <span className="recommended-tag">
                              AI PICK
                            </span>

                          </div>

                          {/* IMAGE */}

                          <div className="product-image-box">

                            {product ? (
                              <img
                                src={getImageUrl(
                                  product.image
                                )}
                                alt={
                                  product.name
                                }
                                onError={(
                                  e
                                ) => {
                                  e.currentTarget.src =
                                    "/placeholder.png";
                                }}
                              />
                            ) : (
                              <div className="no-product-image">
                                {item.icon}
                              </div>
                            )}

                          </div>

                          {/* INFO */}

                          <div className="product-info">

                            <span className="product-label">
                              RECOMMENDED
                            </span>

                            <h3>
                              {product?.name ||
                                item
                                  .recommendation
                                  .name}
                            </h3>

                            <div className="shade-row">

                              <span
                                className="shade-dot"
                                style={{
                                  backgroundColor:
                                    item
                                      .recommendation
                                      .color,
                                }}
                              />

                              <span>
                                {
                                  item
                                    .recommendation
                                    .name
                                }
                              </span>

                            </div>

                            <p className="product-description">
                              {
                                item
                                  .recommendation
                                  .text
                              }
                            </p>

                            {product?.price && (
                              <div className="price">
                                Rs.{" "}
                                {
                                  product.price
                                }
                              </div>
                            )}

                            {product ? (
                              <button
                                type="button"
                                className="product-cart-btn"
                                disabled={
                                  cartLoading ===
                                  product.id
                                }
                                onClick={() =>
                                  addToCart(
                                    product
                                  )
                                }
                              >
                                {cartLoading ===
                                product.id
                                  ? "Adding..."
                                  : "🛒 Add to Cart"}
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="product-cart-btn"
                                onClick={() =>
                                  navigate(
                                    "/products"
                                  )
                                }
                              >
                                View Products
                              </button>
                            )}

                          </div>

                        </div>
                      );
                    }
                  )}

                </div>
              )}

              {/* =================================================
                  ADD ALL
              ================================================= */}

              <div className="add-all-box">

                <div>
                  <h3>
                    Love all three?
                  </h3>

                  <p>
                    Add your complete AI
                    beauty routine to
                    cart in one click.
                  </p>
                </div>

                <button
                  type="button"
                  className="add-all-btn"
                  disabled={
                    cartLoading ===
                    "all"
                  }
                  onClick={
                    addAllToCart
                  }
                >
                  {cartLoading ===
                  "all"
                    ? "Adding..."
                    : "🛒 Add All Recommended"}
                </button>

              </div>

              {/* MESSAGE */}

              {message && (
                <div className="cart-message">
                  💗 {message}
                </div>
              )}

              {/* RESET */}

              <button
                type="button"
                className="again-btn"
                onClick={
                  resetAssistant
                }
              >
                ↻ Start Again
              </button>

            </section>
          )}

      </main>

    </div>
  );
}

export default BeautyAssistant;