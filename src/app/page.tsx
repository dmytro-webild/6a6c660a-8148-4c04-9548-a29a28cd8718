"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import MetricCardTen from '@/components/sections/metrics/MetricCardTen';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';

export default function LandingPage() {
  const navItems = [
    { name: "Home", id: "hero" },
    { name: "About", id: "about" },
    { name: "Products", id: "products" },
    { name: "Reviews", id: "testimonials" },
    { name: "Contact", id: "contact" }
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="compact"
      sizing="mediumLarge"
      background="circleGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Kesar Brown Bake"
          navItems={navItems}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Ajmer's Destination for Premium Cakes & Sweets"
          description="Freshly baked cakes, handcrafted sweets, chocolates, and beautiful gift boxes for every celebration."
          background={{ variant: "radial-gradient" }}
          tag="Premium Bakery"
          tagAnimation="slide-up"
          buttons={[
            { text: "View Menu", href: "#products" },
            { text: "Order on WhatsApp", href: "https://wa.me/919999999999" },
            { text: "Get Directions", href: "https://maps.google.com/?q=Subrata+Rd,+Janta+Colony,+Vaishali+Nagar,+Ajmer" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/female-baker-presenting-various-pastries-transparent-display-cabinet_23-2148028029.jpg"
          imageAlt="Premium cakes and sweets display"
          mediaAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="About Kesar Brown Bake"
          description="Kesar Brown Bake is one of Ajmer's favorite bakery and sweets destinations. Known for fresh desserts, traditional Indian sweets, premium cakes, and beautifully packaged gift boxes, we are the perfect place for birthdays, festivals, and celebrations."
          tag="Our Story"
          tagAnimation="slide-up"
          buttons={[
            { text: "Call Now", href: "tel:+919999999999" }
          ]}
          buttonAnimation="slide-up"
          bulletPoints={[
            { title: "Fresh Daily", description: "Freshly baked items prepared daily with premium ingredients" },
            { title: "Traditional & Modern", description: "Blend of authentic Indian sweets and contemporary pastries" },
            { title: "Beautifully Packaged", description: "Premium gift boxes perfect for any occasion" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/bakery_23-2148011811.jpg"
          imageAlt="Kesar Brown Bake bakery interior"
          mediaAnimation="slide-up"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Our Product Categories"
          description="Discover our wide range of premium bakery items and sweets crafted with love and finest ingredients."
          tag="Explore"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            { id: "cakes", name: "Cakes", price: "₹500 - ₹5000", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-elegant-cake-topper_23-2149232372.jpg", imageAlt: "Premium celebration cakes" },
            { id: "pastries", name: "Pastries", price: "₹50 - ₹300", imageSrc: "http://img.b2bpic.net/free-photo/large-cocktail-glass-with-macaroons-stands-dinner-table_8353-719.jpg", imageAlt: "Cream pastries and chocolate desserts" },
            { id: "cookies", name: "Cookies & Biscuits", price: "₹100 - ₹400", imageSrc: "http://img.b2bpic.net/free-photo/cup-milk-with-biscuits_114579-6938.jpg", imageAlt: "Fresh baked cookies and premium biscuits" },
            { id: "sweets", name: "Indian Sweets", price: "₹300 - ₹1500", imageSrc: "http://img.b2bpic.net/free-photo/top-view-little-delicious-cakes-with-candies-flowers-black_140725-104223.jpg", imageAlt: "Traditional Indian sweets" },
            { id: "chocolates", name: "Chocolates & Desserts", price: "₹200 - ₹2000", imageSrc: "http://img.b2bpic.net/free-photo/delicious-chocolate-composition_23-2147985661.jpg", imageAlt: "Luxury chocolate collection" },
            { id: "gifts", name: "Gift Boxes", price: "₹600 - ₹3000", imageSrc: "http://img.b2bpic.net/free-photo/chocolate-candies-glass-box-white_176420-7489.jpg", imageAlt: "Premium gift box packaging" }
          ]}
        />
      </div>

      <div id="signature" data-section="signature">
        <FeatureCardOne
          title="Signature Items"
          description="Our best-selling favorites that keep customers coming back for more."
          tag="Bestsellers"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          gridVariant="three-columns-all-equal-width"
          animationType="scale-rotate"
          features={[
            { title: "Chocolate Truffle Cake", description: "Rich, decadent chocolate truffle cake with premium ganache topping. Perfect for chocolate lovers.", imageSrc: "http://img.b2bpic.net/free-photo/top-view-chocolate-truffles-ready-be-served_23-2148622314.jpg", imageAlt: "Chocolate Truffle Cake" },
            { title: "Traditional Rasmalai", description: "Authentic Indian sweet with soft cheese dumplings in flavored cream. A festive favorite.", imageSrc: "http://img.b2bpic.net/free-photo/homemade-lemon-cookies-board-marble_114579-87136.jpg", imageAlt: "Traditional Rasmalai" },
            { title: "Premium Barfi Collection", description: "Dry fruit barfi and akhrot barfi with traditional recipes. Beautifully packaged for gifting.", imageSrc: "http://img.b2bpic.net/free-photo/delicious-homemade-small-fruit-cakes-raisin-cakes-top-view_114579-9790.jpg", imageAlt: "Premium Barfi Collection" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Real reviews from happy customers who love Kesar Brown Bake."
          tag="Reviews"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="blur-reveal"
          testimonials={[
            { id: "1", name: "Priya Sharma", role: "Festival Shopper", company: "Ajmer", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/close-up-positive-executive-work_1098-519.jpg", imageAlt: "happy customer smiling portrait woman" },
            { id: "2", name: "Rajesh Patel", role: "Birthday Organizer", company: "Ajmer", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3800.jpg", imageAlt: "happy customer male portrait smile" },
            { id: "3", name: "Neha Gupta", role: "Regular Customer", company: "Ajmer", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/smiling-business-woman-looking-up-copy-space_1262-3088.jpg", imageAlt: "young woman happy customer portrait" },
            { id: "4", name: "Amit Kumar", role: "Gift Buyer", company: "Ajmer", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/attractive-middle-aged-bearded-man-t-shirt_176420-18703.jpg", imageAlt: "happy male customer professional portrait" },
            { id: "5", name: "Kavya Singh", role: "Corporate Client", company: "Ajmer", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-natural-pretty-woman-with-curly-hairstyle_285396-4322.jpg", imageAlt: "young woman smiling customer portrait" },
            { id: "6", name: "Vikram Reddy", role: "Chocolate Enthusiast", company: "Ajmer", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/smiling-handsome-businessman-leaning-knees_1262-5774.jpg", imageAlt: "professional man happy customer portrait" }
          ]}
        />
      </div>

      <div id="why-us" data-section="why-us">
        <MetricCardTen
          title="Why Choose Kesar Brown Bake"
          description="What makes us Ajmer's favorite bakery destination."
          tag="Our Strengths"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          metrics={[
            { id: "fresh", title: "Fresh Daily", subtitle: "Items prepared fresh every day", category: "Quality", value: "✓" },
            { id: "variety", title: "Huge Variety", subtitle: "Sweets, cakes, pastries & more", category: "Selection", value: "✓" },
            { id: "staff", title: "Friendly Staff", subtitle: "Professional and courteous team", category: "Service", value: "✓" },
            { id: "packaging", title: "Modern Packaging", subtitle: "Beautiful gift boxes for all occasions", category: "Presentation", value: "✓" },
            { id: "value", title: "Great Value", subtitle: "Premium quality at reasonable prices", category: "Pricing", value: "✓" }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Visit Us Today\n\nSubrata Rd, Janta Colony, Vaishali Nagar, Ajmer, Rajasthan 305004"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          animationType="entrance-slide"
          buttons={[
            { text: "Open in Google Maps", href: "https://maps.google.com/?q=Subrata+Rd,+Janta+Colony,+Vaishali+Nagar,+Ajmer,+Rajasthan+305004" },
            { text: "Call Now", href: "tel:+919999999999" },
            { text: "Order via WhatsApp", href: "https://wa.me/919999999999" }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Company",              items: [
                { label: "Home", href: "#hero" },
                { label: "About", href: "#about" },
                { label: "Products", href: "#products" },
                { label: "Reviews", href: "#testimonials" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Call Us", href: "tel:+919999999999" },
                { label: "WhatsApp", href: "https://wa.me/919999999999" },
                { label: "Email", href: "mailto:info@kesarbrownbake.com" },
                { label: "Location", href: "https://maps.google.com/?q=Subrata+Rd,+Janta+Colony,+Vaishali+Nagar,+Ajmer" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Disclaimer", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2024 Kesar Brown Bake. All rights reserved. Premium bakery and sweets from Ajmer."
        />
      </div>
    </ThemeProvider>
  );
}
