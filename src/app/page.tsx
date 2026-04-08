"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLargeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="soft-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Arrangements",
          id: "products",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Nikro"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Nikro"
      description="Exquisite floral artistry for every moment, curated with love and precision in our studio."
      buttons={[
        {
          text: "Explore Arrangements",
          href: "#products",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/wooden-podium-with-dried-rose-petals-demonstrate-products-cosmetics-gifts-valentine-mothe_1258-111050.jpg",
          imageAlt: "Floral Arrangement 1",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-selective-closeup-shot-pink-garden-roses-glass-vase_181624-2912.jpg",
          imageAlt: "Floral Arrangement 2",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-flower-press-technique-still-life_23-2150276383.jpg",
          imageAlt: "Floral Arrangement 3",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/food-crisis-concept-still-life_23-2150198344.jpg",
          imageAlt: "Floral Arrangement 4",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-closeup-shot-luxurious-bouquet-orange-brown-roses-black-background_181624-24211.jpg",
          imageAlt: "Floral Arrangement 5",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910684.jpg",
          imageAlt: "Floral Arrangement 6",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="The Nikro Philosophy"
      description={[
        "At Nikro, we believe flowers are more than decoration; they are a language of emotion. Our studio focuses on sustainable practices and seasonal blooms to create art that captures the essence of nature.",
        "Founded on a passion for botany and design, every bouquet we craft is a unique masterpiece, ensuring that beauty finds its way into every home.",
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Nikro",
          name: "Morning Mist",
          price: "$65",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-bunch-flowers-wooden-background-horizontal-view-from_1220-1133.jpg",
        },
        {
          id: "p2",
          brand: "Nikro",
          name: "Forest Glow",
          price: "$85",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-bouquet-white-color-alstroemeria-flowers-white-vase-black-background-with-copy-space_141793-8003.jpg",
        },
        {
          id: "p3",
          brand: "Nikro",
          name: "Botanical Dream",
          price: "$120",
          rating: 4,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-minimal-plant-glass_23-2148835360.jpg",
        },
        {
          id: "p4",
          brand: "Nikro",
          name: "Golden Hour",
          price: "$95",
          rating: 5,
          reviewCount: "20",
          imageSrc: "http://img.b2bpic.net/free-photo/spring-floral-background-with-iris-illustration-remixed-from-public-domain-artworks_53876-104142.jpg",
        },
        {
          id: "p5",
          brand: "Nikro",
          name: "Velvet Petals",
          price: "$75",
          rating: 5,
          reviewCount: "9",
          imageSrc: "http://img.b2bpic.net/free-photo/vase-with-dry-wheat_23-2148879076.jpg",
        },
        {
          id: "p6",
          brand: "Nikro",
          name: "Spring Awakening",
          price: "$110",
          rating: 5,
          reviewCount: "11",
          imageSrc: "http://img.b2bpic.net/free-photo/white-flowers-tea-pot_23-2147752451.jpg",
        },
      ]}
      title="Seasonal Collections"
      description="Discover our signature arrangements, handcrafted daily from the freshest seasonal stems."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Elena R.",
          handle: "@elena_r",
          testimonial: "The arrangements are breathtaking. Truly a piece of floral art.",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-gardeners-growing-plants-shooting-them-phone_74855-16434.jpg",
        },
        {
          id: "2",
          name: "Marcus T.",
          handle: "@mt_designs",
          testimonial: "Best studio in town. Nikro captures the season perfectly.",
          imageSrc: "http://img.b2bpic.net/free-photo/women-shopping-buying-consumer-products-customer-day-celebration_23-2151623488.jpg",
        },
        {
          id: "3",
          name: "Sophia L.",
          handle: "@sophial_flowers",
          testimonial: "Incredible quality and service. Will definitely be ordering more.",
          imageSrc: "http://img.b2bpic.net/free-photo/overjoyed-dark-skinned-excited-woman-raises-palms-exclaims-gladfully-holds-pot-cactus-wears-yellow-turtleneck-sits-chair-hears-excellent-news-human-emotions-reactions-concept_273609-45447.jpg",
        },
        {
          id: "4",
          name: "David W.",
          handle: "@dw_gift",
          testimonial: "My wife absolutely loved the bouquet. Stunning attention to detail.",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-age-brunette-woman-holding-anniversary-present-bouquet-flowers-screaming-proud-celebrating-victory-success-very-excited-with-raised-arms_839833-2583.jpg",
        },
        {
          id: "5",
          name: "Chloe B.",
          handle: "@chloeb_studio",
          testimonial: "A unique vision in floral design. I am a lifelong customer.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-florist-writing-notepad-with-laptop-desk_23-2147929475.jpg",
        },
      ]}
      title="Echoes of Gratitude"
      description="What our patrons say about their Nikro experience."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Inquiries"
      title="Stay Connected"
      description="Sign up for seasonal collection releases and floral care tips."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Studio",
              href: "#",
            },
            {
              label: "Care Tips",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Shop Flowers",
              href: "#products",
            },
            {
              label: "Workshops",
              href: "#",
            },
            {
              label: "Events",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Nikro"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
