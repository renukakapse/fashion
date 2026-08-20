import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  FaShippingFast,
  FaGem,
  FaTags,
  FaHeadset,
} from "react-icons/fa";

import axios from "axios";
import { useCart } from "../context/CartContext";

function Hero() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  const { addToCart, cartItems = [] } = useCart();

  // =====================================================
  // FETCH TRENDING PRODUCTS
  // =====================================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/product/getallproduct"
        );

        let products = [];

        if (Array.isArray(response.data)) {
          products = response.data;
        } else if (Array.isArray(response.data?.products)) {
          products = response.data.products;
        } else if (Array.isArray(response.data?.data)) {
          products = response.data.data;
        }

        setFeaturedProducts(products);
      } catch (error) {
        console.error(
          "TRENDING PRODUCTS ERROR:",
          error.response?.data || error.message
        );

        setFeaturedProducts([]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="bg-white overflow-hidden">

      {/* =====================================================
          FLASH SALE
      ===================================================== */}

      <section className="bg-yellow-100 text-center px-3 sm:px-5 py-3 sm:py-4">
        <p className="font-semibold text-xs sm:text-sm md:text-base leading-5">
          🎉 Flat 30% OFF on First Order | Use Code: WELCOME30
        </p>
      </section>


      {/* =====================================================
          HERO BANNER
      ===================================================== */}

      <section className="relative w-full min-h-[70vh] sm:min-h-[75vh] md:min-h-[80vh] lg:min-h-[90vh] overflow-hidden">

        <img
          src="/bannerfash.png"
          alt="Fashion Banner"
          className="
            absolute inset-0
            w-full h-full
            object-cover
            object-center
            sm:object-center
            md:object-center
            lg:object-center
          "
        />

        {/* OVERLAY */}

        <div className="absolute inset-0 bg-black/50" />

        {/* HERO CONTENT */}

        <div className="relative z-10 min-h-[70vh] sm:min-h-[75vh] md:min-h-[80vh] lg:min-h-[90vh] flex items-center">

          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-16">

            <div className="max-w-2xl text-white text-center sm:text-left">

              <p className="text-yellow-400 font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm md:text-base mb-3">
                ThreeMode Fashion
              </p>

              <h1
                className="
                  text-4xl
                  sm:text-5xl
                  md:text-6xl
                  lg:text-7xl
                  xl:text-8xl
                  font-extrabold
                  leading-tight
                "
              >
                Discover
                <br className="hidden sm:block" />
                Your Style
              </h1>

              <p
                className="
                  mt-4
                  sm:mt-5
                  md:mt-6
                  text-sm
                  sm:text-base
                  md:text-lg
                  lg:text-xl
                  text-gray-200
                  max-w-xl
                  mx-auto
                  sm:mx-0
                "
              >
                Premium fashion for Men, Women & Kids.
                Discover trendy styles made for everyone.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 justify-center sm:justify-start">

                <Link
                  to="/shop"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    bg-yellow-400
                    hover:bg-yellow-300
                    text-black
                    px-6
                    sm:px-8
                    py-3
                    sm:py-4
                    rounded-xl
                    font-bold
                    text-sm
                    sm:text-base
                    transition
                    duration-300
                    shadow-lg
                  "
                >
                  Explore Collection →
                </Link>

                <Link
                  to="/shop"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    border
                    border-white
                    hover:bg-white
                    hover:text-black
                    text-white
                    px-6
                    sm:px-8
                    py-3
                    sm:py-4
                    rounded-xl
                    font-semibold
                    text-sm
                    sm:text-base
                    transition
                    duration-300
                  "
                >
                  Shop Now
                </Link>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          SHOP BY CATEGORY
      ===================================================== */}

      <section className="max-w-7xl mx-auto py-12 sm:py-14 md:py-16 lg:py-20 px-4 sm:px-6 md:px-8">

        <div className="text-center mb-8 sm:mb-10 md:mb-12">

          <p className="text-yellow-600 uppercase tracking-[0.25em] font-semibold text-xs sm:text-sm">
            Collections
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Shop By Category
          </h2>

          <p className="text-gray-500 text-sm sm:text-base mt-3">
            Explore Fashion For Everyone
          </p>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-7 lg:gap-8">

          {/* MEN */}

          <CategoryCard
            image="/men.jpg"
            alt="Men"
            title="Men"
            link="/men"
          />

          {/* WOMEN */}

          <CategoryCard
            image="/women.jpg"
            alt="Women"
            title="Women"
            link="/women"
          />

          {/* KIDS */}

          <CategoryCard
            image="/kids.jpg"
            alt="Kids"
            title="Kids"
            link="/kids"
          />

        </div>
      </section>


      {/* =====================================================
          SHOP BY STYLE
      ===================================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-14 md:py-16 lg:py-20">

        <div className="text-center mb-8 sm:mb-10 md:mb-12">

          <p className="text-yellow-600 uppercase tracking-[0.25em] font-semibold text-xs sm:text-sm">
            Collections
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Shop By Style
          </h2>

          <p className="text-gray-500 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            Discover Premium Collections For Men, Women & Kids
          </p>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-7 lg:gap-8">

          <StyleCard
            image="/formal.jpg"
            alt="Men Formal"
            title="Men Formal"
            description="Elegant Office & Business Wear"
            link="/men/formal"
          />

          <StyleCard
            image="/casual.jpg"
            alt="Men Casual"
            title="Men Casual"
            description="Everyday Comfortable Fashion"
            link="/men/casual"
          />

          <StyleCard
            image="/tedinal.jpg"
            alt="Men Traditional"
            title="Men Traditional"
            description="Kurta, Sherwani & Ethnic Wear"
            link="/men/traditional"
          />

          <StyleCard
            image="/womenformal.jpg"
            alt="Women Formal"
            title="Women Formal"
            description="Office & Corporate Collection"
            link="/women/formal"
          />

          <StyleCard
            image="/womencasual.jpg"
            alt="Women Casual"
            title="Women Casual"
            description="Trendy Everyday Collection"
            link="/women/casual"
          />

          <StyleCard
            image="/woment.jpg"
            alt="Women Traditional"
            title="Women Traditional"
            description="Sarees, Kurtis & Ethnic Wear"
            link="/women/traditional"
          />

          <StyleCard
            image="/boys.jpg"
            alt="Boys Collection"
            title="Boys Collection"
            description="Stylish Fashion For Boys"
            link="/kids/boys"
          />

          <StyleCard
            image="/girls.jpg"
            alt="Girls Collection"
            title="Girls Collection"
            description="Trendy Fashion For Girls"
            link="/kids/girls"
          />

          <StyleCard
            image="/babyy.jpg"
            alt="Baby Collection"
            title="Baby Collection"
            description="Cute & Comfortable Baby Wear"
            link="/kids/baby"
          />

        </div>
      </section>


      {/* =====================================================
          TRENDING PRODUCTS
      ===================================================== */}

      <section className="max-w-7xl mx-auto py-12 sm:py-14 md:py-16 lg:py-20 px-4 sm:px-6 md:px-8">

        <div className="text-center mb-8 sm:mb-10 md:mb-12">

          <p className="text-yellow-600 uppercase tracking-[0.25em] font-semibold text-xs sm:text-sm">
            Latest Collection
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Trending Products
          </h2>

        </div>


        {featuredProducts.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-7 lg:gap-8">

            {featuredProducts.slice(0, 6).map((product) => {

              const productId =
                product._id || product.id;

              let productImage =
                "https://via.placeholder.com/500x600?text=No+Image";

              if (
                Array.isArray(product.images) &&
                product.images.length > 0
              ) {

                const firstImage =
                  product.images[0];

                if (
                  typeof firstImage === "object" &&
                  firstImage?.url
                ) {
                  productImage =
                    firstImage.url;
                } else if (
                  typeof firstImage === "string"
                ) {
                  productImage =
                    firstImage;
                }
              }

              const productName =
                product.pName ||
                product.name ||
                "Product";

              const productDescription =
                product.desc ||
                product.description ||
                "No description available.";

              const productAlreadyInCart =
                Array.isArray(cartItems) &&
                cartItems.some((item) => {

                  const cartProductId =
                    item.productId?._id ||
                    item.productId ||
                    item._id ||
                    item.id;

                  return (
                    String(cartProductId) ===
                    String(productId)
                  );
                });

              return (

                <div
                  key={productId}
                  className="
                    bg-white
                    rounded-2xl
                    shadow-lg
                    p-4
                    sm:p-5
                    hover:shadow-2xl
                    transition
                    duration-300
                  "
                >

                  {/* IMAGE */}

                  <div className="relative">

                    <div className="absolute top-3 right-3 text-red-500 text-xl sm:text-2xl z-10">
                      ❤️
                    </div>

                    <Link
                      to={`/product/${productId}`}
                    >
                      <img
                        src={productImage}
                        alt={productName}
                        className="
                          h-64
                          sm:h-72
                          md:h-80
                          lg:h-[360px]
                          w-full
                          object-cover
                          rounded-xl
                        "
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://via.placeholder.com/500x600?text=No+Image";
                        }}
                      />
                    </Link>

                  </div>


                  {/* INFO */}

                  <div className="mt-4">

                    {product.brand && (
                      <p className="text-xs text-yellow-600 font-bold uppercase tracking-wider">
                        {product.brand}
                      </p>
                    )}

                    <h3 className="mt-1 text-lg sm:text-xl font-bold line-clamp-1">
                      {productName}
                    </h3>

                    <p className="text-gray-600 text-sm sm:text-base line-clamp-2 mt-1 min-h-[40px]">
                      {productDescription}
                    </p>

                    <p className="font-bold text-xl mt-3">
                      ₹{product.price || 0}
                    </p>


                    {/* BUTTONS */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">

                      {productAlreadyInCart ? (

                        <Link
                          to="/cart"
                          className="
                            bg-green-600
                            hover:bg-green-700
                            text-white
                            text-center
                            py-3
                            rounded-xl
                            font-semibold
                          "
                        >
                          Go to Cart
                        </Link>

                      ) : (

                        <button
                          onClick={() =>
                            addToCart({
                              ...product,
                              id: productId,
                              title: productName,
                              image: productImage,
                              description:
                                productDescription,
                            })
                          }
                          className="
                            bg-black
                            hover:bg-gray-800
                            text-white
                            py-3
                            rounded-xl
                            font-semibold
                          "
                        >
                          Add to Cart
                        </button>

                      )}

                      <Link
                        to={`/product/${productId}`}
                        className="
                          bg-yellow-400
                          hover:bg-yellow-300
                          text-black
                          text-center
                          py-3
                          rounded-xl
                          font-semibold
                        "
                      >
                        View Details
                      </Link>

                    </div>

                  </div>

                </div>

              );
            })}

          </div>

        ) : (

          <p className="text-center text-gray-500 text-sm sm:text-base">
            No trending products available.
          </p>

        )}

      </section>


      {/* =====================================================
          ABOUT
      ===================================================== */}

      <section
        className="
          py-12
          sm:py-16
          md:py-20
          lg:py-24
          px-4
          sm:px-6
          md:px-8
          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage:
            "url('/banner2.jpg')",
        }}
      >

        <div
          className="
            max-w-7xl
            mx-auto
            grid
            grid-cols-1
            md:grid-cols-2
            gap-8
            md:gap-10
            lg:gap-14
            items-center
          "
        >

          <img
            src="/fashin.jpg"
            className="
              rounded-2xl
              shadow-lg
              w-full
              h-[300px]
              sm:h-[400px]
              md:h-[450px]
              lg:h-[500px]
              object-cover
            "
            alt="About ThreeMode Fashion"
          />

          <div className="text-center md:text-left">

            <p className="text-yellow-400 uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold">
              About Us
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-5 text-white">
              About ThreeMode Fashion
            </h2>

            <p className="mb-5 sm:mb-6 text-white text-sm sm:text-base lg:text-lg leading-7">
              Premium fashion for modern lifestyle with
              comfort & style. Discover stylish clothing
              for Men, Women & Kids.
            </p>

            <Link
              to="/shop"
              className="
                inline-flex
                items-center
                justify-center
                bg-yellow-400
                hover:bg-yellow-300
                text-black
                px-6
                sm:px-8
                py-3
                rounded-xl
                font-bold
              "
            >
              Explore Collection →
            </Link>

          </div>

        </div>
      </section>


      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}

      <section className="max-w-7xl mx-auto py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8">

        <div className="text-center mb-8 sm:mb-10 md:mb-12">

          <p className="text-yellow-600 uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold">
            Our Benefits
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Why Choose Us
          </h2>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-7 lg:gap-8">

          <FeatureCard
            icon={<FaGem />}
            title="Premium Quality"
            description="Crafted with the finest materials to ensure long-lasting quality and elegance."
          />

          <FeatureCard
            icon={<FaTags />}
            title="Affordable Luxury"
            description="Premium products at prices that fit your budget without compromising quality."
          />

          <FeatureCard
            icon={<FaShippingFast />}
            title="Free Delivery"
            description="Enjoy free and fast shipping on all eligible orders across the country."
          />

          <FeatureCard
            icon={<FaHeadset />}
            title="24/7 Support"
            description="Our customer support team is available anytime to assist you with your needs."
          />

        </div>

      </section>

    </div>
  );
}


/* =========================================================
   CATEGORY CARD
========================================================= */

function CategoryCard({
  image,
  alt,
  title,
  link,
}) {
  return (
    <div className="relative group overflow-hidden rounded-2xl shadow-lg">

      <Link to={link} className="block">

        <img
          src={image}
          alt={alt}
          className="
            w-full
            h-[320px]
            sm:h-[360px]
            md:h-[400px]
            lg:h-[450px]
            object-cover
            group-hover:scale-105
            transition
            duration-500
          "
        />

        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition flex items-center justify-center">

          <span
            className="
              bg-yellow-400
              hover:bg-yellow-300
              px-7
              sm:px-9
              py-3
              rounded-xl
              font-bold
              text-base
              sm:text-lg
              shadow-lg
            "
          >
            {title}
          </span>

        </div>

      </Link>

    </div>
  );
}


/* =========================================================
   STYLE CARD
========================================================= */

function StyleCard({
  image,
  alt,
  title,
  description,
  link,
}) {
  return (

    <div
      className="
        group
        rounded-2xl
        overflow-hidden
        shadow-lg
        hover:shadow-2xl
        transition-all
        duration-500
        bg-white
      "
    >

      <Link to={link} className="block">

        <div className="overflow-hidden">

          <img
            src={image}
            alt={alt}
            className="
              w-full
              h-[300px]
              sm:h-[330px]
              md:h-[360px]
              lg:h-[420px]
              object-cover
              group-hover:scale-110
              transition
              duration-700
            "
          />

        </div>

        <div className="bg-white p-5 sm:p-6 text-center">

          <h3 className="text-xl sm:text-2xl font-bold">
            {title}
          </h3>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            {description}
          </p>

          <span
            className="
              inline-block
              mt-4
              sm:mt-5
              bg-black
              text-white
              px-5
              sm:px-6
              py-2.5
              rounded-full
              hover:bg-yellow-400
              hover:text-black
              transition
            "
          >
            Shop Now
          </span>

        </div>

      </Link>

    </div>
  );
}


/* =========================================================
   FEATURE CARD
========================================================= */

function FeatureCard({
  icon,
  title,
  description,
}) {
  return (

    <div
      className="
        bg-white
        shadow-lg
        rounded-2xl
        p-6
        sm:p-7
        md:p-8
        text-center
        hover:shadow-2xl
        transition
      "
    >

      <div className="text-4xl sm:text-5xl text-yellow-500 mx-auto mb-4 flex justify-center">
        {icon}
      </div>

      <h3 className="text-lg sm:text-xl font-bold mb-2">
        {title}
      </h3>

      <p className="text-gray-600 text-sm sm:text-base leading-6">
        {description}
      </p>

    </div>
  );
}


export default Hero;