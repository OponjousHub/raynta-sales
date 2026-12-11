const features = [
  {
    number: "01",
    title: "Complete Online Store",
    description:
      "A polished shopping experience with product listings, categories, product variations, search, cart, and checkout.",
  },
  {
    number: "02",
    title: "Powerful Store Administration",
    description:
      "Manage products, orders, customers, inventory, coupons, shipping, and store settings from one dashboard.",
  },
  {
    number: "03",
    title: "Integrated Payments",
    description:
      "Accept online payments through Paystack and Flutterwave, with support for multiple payment currencies.",
  },
  {
    number: "04",
    title: "Customer Accounts",
    description:
      "Give customers their own accounts, order history, saved addresses, and secure account management.",
  },
  {
    number: "05",
    title: "Store Analytics",
    description:
      "Understand your store's performance with dashboard statistics, sales insights, and customer analytics.",
  },
  {
    number: "06",
    title: "Your Own Infrastructure",
    description:
      "Deploy to your own cloud accounts and maintain control of your store, database, and hosting environment.",
  },
];

const steps = [
  {
    number: "01",
    title: "Purchase RAYNTA",
    description:
      "Get the complete single-vendor e-commerce software package and documentation.",
  },
  {
    number: "02",
    title: "Set Up Your Services",
    description:
      "Prepare your hosting, database, email, image storage, and payment provider accounts.",
  },
  {
    number: "03",
    title: "Deploy Your Store",
    description:
      "Follow the installation guide to configure, deploy, and initialize your store.",
  },
  {
    number: "04",
    title: "Start Selling",
    description:
      "Add your products, configure your store, and welcome your customers online.",
  },
];

const faqs = [
  {
    question: "What is RAYNTA?",
    answer:
      "RAYNTA is a complete single-vendor e-commerce software solution that allows you to launch and manage your own online store.",
  },
  {
    question: "Is this a monthly subscription?",
    answer:
      "The Single-Vendor product is planned as a one-time purchase with perpetual use of the version you purchase. Optional future services or products may be offered separately.",
  },
  {
    question: "Do I need to pay for hosting and other services?",
    answer:
      "Yes. You deploy RAYNTA using your own hosting, database, email, image storage, and payment provider accounts. Charges from those services are separate from the software purchase.",
  },
  {
    question: "Can I customize my store?",
    answer:
      "You can modify the software for your own store and hire a developer to help customize or maintain it, subject to the applicable license terms.",
  },
  {
    question: "Does RAYNTA include documentation?",
    answer:
      "Yes. Detailed documentation will guide you through deployment, setup, store management, products, orders, payments, and customer features.",
  },
  {
    question: "Does the purchase include technical support?",
    answer:
      "The product is planned to include 30 days of initial technical support covering installation guidance, initial configuration, and reproducible software defects, subject to the final support policy.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="text-2xl font-black tracking-tight">
            RAYNTA<span className="text-indigo-600">.</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="hover:text-indigo-600">
              Features
            </a>
            <a href="#preview" className="hover:text-indigo-600">
              Preview
            </a>
            <a href="#setup" className="hover:text-indigo-600">
              Setup
            </a>
            <a href="#security" className="hover:text-indigo-600">
              Security
            </a>
            <a href="#faq" className="hover:text-indigo-600">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://raynta-staging.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-indigo-600 px-5 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
            >
              Live Demo ↗
            </a>

            <a
              href="#pricing"
              className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Get RAYNTA
            </a>
          </div>
        </div>
      </header>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <span className="mb-6 inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-300">
              Complete Single-Vendor E-Commerce Software
            </span>

            <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Your Store.
              <br />
              Your Business.
              <br />
              <span className="text-indigo-400">Your Platform.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              Launch and manage your own online store with a complete e-commerce
              platform built for real-world business operations. No need to
              build everything from scratch.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#pricing"
                className="rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white transition hover:bg-indigo-500"
              >
                Get Started →
              </a>

              <a
                href="https://raynta-staging.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Live Demo
              </a>
            </div>

            <p className="mt-6 text-sm text-slate-400">
              One-time software purchase · Your own hosting · Full store
              management
            </p>
          </div>

          {/* Storefront Screenshot */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white p-2 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-slate-200 px-3 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-slate-500">
                RAYNTA Storefront Preview
              </span>
            </div>

            <img
              src="/images/sell-hero.webp"
              alt="RAYNTA single-vendor e-commerce storefront preview"
              className="h-auto w-full rounded-b-lg"
            />
          </div>
        </div>
      </section>
      {/* Features */}
      <section id="features" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Everything You Need
            </span>
            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              More than just an online storefront
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              RAYNTA brings the essential tools for running an online retail
              business together in one complete software solution.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl"
              >
                <div className="text-sm font-bold text-indigo-600">
                  FEATURE {feature.number}
                </div>
                <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Store and Admin preview */}
      {/* Storefront and Admin Preview */}
      <section id="preview" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          {/* Storefront Gallery */}
          <div>
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                Customer Experience
              </span>
              <h2 className="mt-4 text-4xl font-black tracking-tight">
                A complete shopping experience
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                From discovering products to completing purchases, RAYNTA
                provides customers with the essential tools for convenient
                online shopping.
              </p>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  image: "categories.webp",
                  title: "Product Categories",
                  description: "Explore products through organized categories.",
                },
                {
                  image: "products.webp",
                  title: "Product Catalogue",
                  description: "Browse products and discover available items.",
                },
                {
                  image: "product-details.webp",
                  title: "Product Details",
                  description:
                    "View product information and available options.",
                },
                {
                  image: "cart.webp",
                  title: "Shopping Cart",
                  description: "Review selected products before checkout.",
                },
                {
                  image: "checkout.webp",
                  title: "Secure Checkout",
                  description:
                    "Complete orders through the integrated checkout process.",
                },
                {
                  image: "featured.webp",
                  title: "Featured Products",
                  description: "Be the first to explore our new arrival.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-56 items-center justify-center overflow-hidden bg-white p-3">
                    <img
                      src={`/images/storefront/${item.image}`}
                      alt={item.title}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>

                  <div className="border-t border-slate-100 p-6">
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Admin Gallery */}
          <div className="mt-28">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                Store Administration
              </span>
              <h2 className="mt-4 text-4xl font-black tracking-tight">
                Manage your business from one dashboard
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                RAYNTA provides store owners with administrative tools to manage
                products, orders, customers, and business performance.
              </p>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {[
                {
                  image: "dashboard.webp",
                  title: "Admin Dashboard",
                  description:
                    "Monitor store activity and business performance.",
                },
                {
                  image: "products.webp",
                  title: "Product Management",
                  description: "Manage your product catalogue and inventory.",
                },
                {
                  image: "orders.webp",
                  title: "Order Management",
                  description: "Review and manage customer orders.",
                },
                {
                  image: "analytics.webp",
                  title: "Store Analytics",
                  description: "Understand sales and customer activity.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex h-64 items-center justify-center overflow-hidden bg-white p-3">
                    <img
                      src={`/images/admin/${item.image}`}
                      alt={item.title}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>

                  <div className="border-t border-slate-100 p-6">
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="https://raynta-staging.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white transition hover:bg-indigo-700"
              >
                Explore the Live Demo →
              </a>
            </div>
          </div>
        </div>
      </section>
      ```tsx
      {/* Easy Setup */}
      <section id="setup" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Simple Deployment Process
            </span>

            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              Your online store, ready to launch
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              RAYNTA comes with the complete e-commerce application already
              developed. Follow the documentation to configure your services,
              deploy your store, and prepare your business for online selling.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                number: "01",
                title: "Get RAYNTA",
                description:
                  "Purchase the software and receive the RAYNTA package together with access to the installation documentation.",
              },
              {
                number: "02",
                title: "Prepare Your Services",
                description:
                  "Create your own accounts for hosting, database, email delivery, image storage, and payment processing.",
              },
              {
                number: "03",
                title: "Deploy Your Store",
                description:
                  "Deploy the application to Vercel and connect your Neon PostgreSQL database using the documented installation process.",
              },
              {
                number: "04",
                title: "Initialize Your Store",
                description:
                  "Complete the initial store setup and create your administrator account to access the management dashboard.",
              },
              {
                number: "05",
                title: "Configure Your Business",
                description:
                  "Connect your payment providers, configure email and image storage, add products, and customize your store settings.",
              },
              {
                number: "06",
                title: "Launch and Start Selling",
                description:
                  "Review your storefront, verify your configurations, and make your online store available to customers.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600 text-xl font-black text-white">
                  {step.number}
                </div>

                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-indigo-100 bg-indigo-50 p-8 text-center">
            <h3 className="text-xl font-bold text-slate-900">
              Need help getting started?
            </h3>

            <p className="mx-auto mt-3 max-w-2xl leading-7 text-slate-600">
              Our documentation provides step-by-step guidance for installation,
              deployment, external service configuration, and store management.
            </p>

            <a
              href="https://doc.raynta.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white transition hover:bg-indigo-700"
            >
              Explore the Documentation →
            </a>
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-slate-500">
            Hosting, database, email, image storage, and payment provider
            accounts are managed by the buyer. Third-party service charges are
            separate from the RAYNTA software purchase.
          </p>
        </div>
      </section>
      ```
      {/* Security & Customer Protection */}
      <section id="security" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Security & Customer Protection
            </span>

            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              A safer shopping experience, built into RAYNTA
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Customer trust matters. RAYNTA includes security features designed
              to help protect customer accounts, personal information, and store
              administration while supporting a safer online shopping
              experience.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "🔐",
                title: "Secure Authentication",
                description:
                  "Authentication and protected account access help prevent unauthorized access to customer and administrator accounts.",
              },
              {
                icon: "✉️",
                title: "Email Verification",
                description:
                  "Email verification helps confirm customer email addresses during account registration.",
              },
              {
                icon: "🛡️",
                title: "Two-Factor Authentication",
                description:
                  "An additional verification step helps strengthen account security beyond passwords alone.",
              },
              {
                icon: "🔑",
                title: "Password Protection",
                description:
                  "Customers can securely change their passwords or use the password recovery process when access is lost.",
              },
              {
                icon: "💻",
                title: "Session Management",
                description:
                  "Customers can review active sessions and log out across sessions to help protect their accounts.",
              },
              {
                icon: "👤",
                title: "Access Control",
                description:
                  "Protected administrative functions and authenticated access help keep store management tools restricted to authorized users.",
              },
              {
                icon: "💳",
                title: "Trusted Payment Providers",
                description:
                  "Integrated Paystack and Flutterwave payment services handle payment processing, so RAYNTA does not need to store customers' card details.",
              },
              {
                icon: "⚙️",
                title: "Account Security Controls",
                description:
                  "Customer account security settings provide tools to manage account protection and access.",
              },
              {
                icon: "🚪",
                title: "Account Access Management",
                description:
                  "Session logout and account management options give customers greater control over their account access.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                  {item.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-indigo-100 bg-indigo-50 p-6 text-center">
            <p className="text-sm leading-7 text-slate-700">
              RAYNTA incorporates security features to support safer online
              shopping and account management. Overall security also depends on
              correct deployment, secure configuration, hosting practices, and
              the security of connected third-party services.
            </p>
          </div>
        </div>
      </section>
      {/* Why RAYNTA */}
      <section className="bg-slate-950 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-400">
              Build Smarter
            </span>
            <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
              Why start from scratch?
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Building a complete e-commerce platform requires time, technical
              resources, and ongoing development. RAYNTA gives you an
              established software foundation to deploy and customize for your
              business.
            </p>
          </div>

          <div className="space-y-5">
            {[
              "A complete e-commerce application instead of a basic template",
              "Storefront and administration features already integrated",
              "Customer accounts, order workflows, and inventory management",
              "Paystack and Flutterwave payment integrations",
              "Detailed documentation to guide deployment and setup",
              "Control over your own hosting and business environment",
            ].map((item) => (
              <div
                key={item}
                className="flex gap-4 rounded-xl border border-white/10 p-5"
              >
                <span className="text-indigo-400">✓</span>
                <p className="text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Pricing placeholder */}
      <section id="pricing" className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            Own Your Store Platform
          </span>
          <h2 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">
            A one-time software purchase
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Purchase RAYNTA and use your licensed version indefinitely. Deploy
            it on your own infrastructure and build your online business on your
            own terms.
          </p>

          <div className="mt-10 rounded-3xl border border-slate-200 p-10 shadow-xl">
            <div className="text-2xl font-black">RAYNTA Single-Vendor</div>
            <p className="mt-4 text-slate-600">
              Complete e-commerce software for your own online store.
            </p>
            <div className="mt-8 text-4xl font-black text-indigo-600">
              Pricing Coming Soon
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Hosting and third-party service charges are separate.
            </p>
          </div>
        </div>
      </section>
      {/* FAQ */}
      <section id="faq" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Frequently Asked Questions
            </span>
            <h2 className="mt-4 text-4xl font-black tracking-tight">
              Questions about RAYNTA?
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-6"
              >
                <summary className="cursor-pointer list-none font-bold">
                  <div className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="text-indigo-600 group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <p className="mt-4 leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-12 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <div className="text-2xl font-black text-white">
              RAYNTA<span className="text-indigo-400">.</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6">
              A complete e-commerce software foundation for your online
              business.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <a href="https://raynta.com" className="hover:text-white">
              RAYNTA
            </a>
            <a href="https://doc.raynta.com" className="hover:text-white">
              Documentation
            </a>
            <a
              href="https://raynta-staging.vercel.app"
              className="hover:text-white"
            >
              Live Demo
            </a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs">
          © {new Date().getFullYear()} RAYNTA. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
