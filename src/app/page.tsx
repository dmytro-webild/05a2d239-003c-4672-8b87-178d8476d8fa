"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="soft-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Sweets",
          id: "#products",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Rajpurohit Sweets"
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboardCarousel
      background={{
        variant: "plain",
      }}
      title="Experience the Royal Taste of Rajpurohit Sweets"
      description="Handcrafted with love and tradition by Moolsingh Rajpurohit. Discover our exquisite range of Kaju delicacies, each a masterpiece plated with silver."
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-from-afar-sweets-cake-with-citrus-fruits-chocolate-bowls-chocolate-cream-yellow-candies-chocolate-slices-limes_140725-111988.jpg",
          imageAlt: "Kaju Katli plated with silver",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tiny-box-full-nuts-marble-table_114579-25033.jpg",
          imageAlt: "Kaju Roll plated with silver",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/chocolade-set-table_140725-9480.jpg",
          imageAlt: "Kaju Kasata plated with silver",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-from-afar-cake-sweets-cake-with-slices-lime-chocolate-bowls-limes-yellow-candies-chocolate-chocolate-cream-table_140725-111328.jpg",
          imageAlt: "Kaju Baite plated with silver",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-indian-dessert-plate-view_23-2149312388.jpg",
          imageAlt: "Kaju Kamal plated with silver",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-brown-cookies-colored-background-cracker-crisp-sweet-color_140725-22030.jpg",
          imageAlt: "Kaju Apple plated with silver",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Our Legacy of Sweetness"
      description="Founded by Moolsingh Rajpurohit, Rajpurohit Sweets carries forward a rich family tradition of crafting premium Indian sweets. Located in Ahmedabad, Gujarat, we are dedicated to using only the finest ingredients to create unforgettable flavors and uphold our heritage."
      imageSrc="http://img.b2bpic.net/free-photo/close-up-man-with-delicious-cupcakes_23-2150847720.jpg"
      imageAlt="Portrait of Moolsingh Rajpurohit"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Handcrafted Perfection",
          description: "Each sweet is meticulously crafted by skilled artisans using traditional methods passed down through generations. Our commitment to detail ensures a superior taste and texture.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-slicing-pound-cake_23-2148613564.jpg",
          imageAlt: "Hands crafting Indian sweets",
        },
        {
          title: "Purest Ingredients",
          description: "We source only the finest quality cashews, pure ghee, and natural flavors. Our dedication to premium ingredients guarantees an authentic and rich taste experience.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cashews-sack-wooden-table_176474-1494.jpg",
          imageAlt: "High-quality cashew nuts",
        },
        {
          title: "Silver Plated Elegance",
          description: "All our kaju sweets are exquisitely plated with pure edible silver leaf, adding a touch of luxury and making them perfect for any celebration or gifting.",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-tasty-sweets-tray_23-2149192054.jpg",
          imageAlt: "Silver plated kaju sweets",
        },
      ]}
      title="The Art of Kaju Delicacies"
      description="Every sweet at Rajpurohit is a testament to purity, tradition, and exquisite taste. Our Kaju items are particularly renowned for their unique preparation."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      carouselMode="buttons"
      products={[
        {
          id: "kaju-katli",
          name: "Kaju Katli",
          price: "₹ 800/kg",
          variant: "Classic diamond-cut cashew fudge",
          imageSrc: "http://img.b2bpic.net/free-photo/turkish-delight-plate-black-table_23-2148080027.jpg",
          imageAlt: "Kaju Katli with silver leaf",
        },
        {
          id: "kaju-roll",
          name: "Kaju Roll",
          price: "₹ 850/kg",
          variant: "Delicate cashew rolls with a rich filling",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-peanut-butter-with-almond-crispy-rice-crackers-yellow-ceramic-plate-with-scattered-almond-wooden-background_141793-9139.jpg",
          imageAlt: "Kaju Roll with silver leaf",
        },
        {
          id: "kaju-kasata",
          name: "Kaju Kasata",
          price: "₹ 900/kg",
          variant: "Layered cashew sweet with unique flavors",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-cake_74190-3635.jpg",
          imageAlt: "Kaju Kasata with silver leaf",
        },
        {
          id: "kaju-baite",
          name: "Kaju Baite",
          price: "₹ 820/kg",
          variant: "Small, delightful cashew bites perfect for snacking",
          imageSrc: "http://img.b2bpic.net/free-photo/turkish-floss-halva-pishmanie-cotton-candy-dessert_114579-85828.jpg",
          imageAlt: "Kaju Baite with silver leaf",
        },
        {
          id: "kaju-kamal",
          name: "Kaju Kamal",
          price: "₹ 950/kg",
          variant: "Artistic lotus-shaped cashew sweet",
          imageSrc: "http://img.b2bpic.net/free-photo/kue-semprits-cocoa-powder-shortbread-plate-marble_114579-70905.jpg",
          imageAlt: "Kaju Kamal with silver leaf",
        },
        {
          id: "kaju-apple",
          name: "Kaju Apple",
          price: "₹ 980/kg",
          variant: "Innovatively shaped cashew sweet in the form of an apple",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-turkish-delights-white-surface_114579-61644.jpg",
          imageAlt: "Kaju Apple with silver leaf",
        },
      ]}
      title="Our Exquisite Kaju Collection"
      description="Indulge in the richness of our signature Kaju sweets, each meticulously prepared and beautifully presented for a truly royal experience."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      carouselMode="buttons"
      metrics={[
        {
          id: "years",
          value: "25+",
          title: "Years of Tradition",
          items: [
            "Mastering sweet craftsmanship",
            "Serving generations of families",
            "Upholding authentic recipes",
          ],
        },
        {
          id: "customers",
          value: "10K+",
          title: "Happy Customers",
          items: [
            "Consistently exceeding expectations",
            "Trusted for festive occasions",
            "Building lasting sweet memories",
          ],
        },
        {
          id: "varieties",
          value: "50+",
          title: "Sweet Varieties",
          items: [
            "Diverse range of Indian mithai",
            "Specializing in Kaju creations",
            "Innovating with classic flavors",
          ],
        },
      ]}
      title="Our Sweet Milestones"
      description="Years of dedication and passion poured into every sweet, bringing joy to countless families across Ahmedabad and beyond."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      carouselMode="buttons"
      testimonials={[
        {
          id: "1",
          name: "Priya Sharma",
          role: "Local Resident",
          testimonial: "Rajpurohit Sweets offers the most authentic Kaju Katli I've ever tasted. The silver plating makes it truly special for festivals!",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-man-talking-phone_23-2148230757.jpg",
          imageAlt: "Priya Sharma",
        },
        {
          id: "2",
          name: "Amit Patel",
          role: "Business Owner",
          testimonial: "For all my corporate gifting, I choose Rajpurohit Sweets. Their quality and presentation, especially the Kaju rolls, are unmatched.",
          imageSrc: "http://img.b2bpic.net/free-photo/expressive-young-guy-posing-studio_176474-98663.jpg",
          imageAlt: "Amit Patel",
        },
        {
          id: "3",
          name: "Dr. Kavita Singh",
          role: "Food Critic",
          testimonial: "Moolsingh Rajpurohit has truly mastered the art of sweet making. Every item, from Kaju Kasata to Kaju Apple, is a delight.",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-office-employers-thumbing-up-smiling-two-happy-professional-businesswomen-standing-together-posing-meeting-room-teamwork-business-cooperation-concept_74855-6924.jpg",
          imageAlt: "Dr. Kavita Singh",
        },
        {
          id: "4",
          name: "Suresh Mehta",
          role: "Event Planner",
          testimonial: "Rajpurohit Sweets made our wedding celebration extra special. Their Kaju varieties were a huge hit with all our guests.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-saying-that-all-is-well_1149-1120.jpg",
          imageAlt: "Suresh Mehta",
        },
        {
          id: "5",
          name: "Aisha Khan",
          role: "Home Baker",
          testimonial: "As a baker myself, I appreciate the craftsmanship and pure ingredients. Rajpurohit Sweets sets a benchmark for traditional Indian mithai.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-couple-eating-pretzel_23-2148284472.jpg",
          imageAlt: "Aisha Khan",
        },
      ]}
      title="What Our Customers Say"
      description="Hear from those who have savored the authentic taste and premium quality of Rajpurohit Sweets."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Ahmedabad Food Festival",
        "Gujarat Local Delights",
        "Indian Sweet Makers Association",
        "The Traditional Taste Awards",
        "Local Business Spotlight",
        "Foodie's Choice Magazine",
        "Cultural Heritage Circle",
      ]}
      title="Our Valued Presence"
      description="Proudly serving the community and recognized for our commitment to quality and tradition."
      speed={40}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Connect With Us"
      title="Order Your Favorites Today"
      description="Visit us at our shop in Ahmedabad, Gujarat, or call Moolsingh Rajpurohit directly at +91 8000712402 to place your special orders. We look forward to serving you the finest traditional sweets."
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-street-market-sunset_23-2151530004.jpg"
      imageAlt="Exterior of Rajpurohit Sweets shop"
      mediaAnimation="slide-up"
      mediaPosition="right"
      inputPlaceholder="Enter your email for updates"
      buttonText="Subscribe"
      termsText="Stay updated on our latest creations and offers."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Rajpurohit Sweets"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Sweets",
              href: "#products",
            },
          ],
        },
        {
          title: "Specialties",
          items: [
            {
              label: "Kaju Katli",
              href: "#products",
            },
            {
              label: "Kaju Roll",
              href: "#products",
            },
            {
              label: "Kaju Apple",
              href: "#products",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Call Us: 8000712402",
              href: "tel:+918000712402",
            },
            {
              label: "Visit Us: Ahmedabad, Gujarat, India",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Rajpurohit Sweets. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
