import { ArrowRight, BadgeCheck, Building2, Handshake, ShieldCheck } from "lucide-react"
import { Link } from "react-router"

import { ErrorState } from "@/components/common/error-state"
import { Skeleton } from "@/components/ui/skeleton"
import { buttonVariants } from "@/components/ui/button"
import { CATEGORY_ICONS } from "@/components/property/category-icon"
import { HeroSearch } from "@/components/property/hero-search"
import { PropertySection } from "@/components/property/property-section"
import { useAuth } from "@/hooks/use-auth"
import { useCategories } from "@/hooks/use-categories"
import { useFeaturedProperties, useLatestProperties } from "@/hooks/use-properties"
import { canAccessDashboard } from "@/lib/permissions"
import { cn } from "@/lib/utils"

const HERO_IMAGE = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"

export default function HomePage() {
  const featured = useFeaturedProperties(6)
  const latest = useLatestProperties(6)

  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img
          src={HERO_IMAGE}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 size-full object-cover opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary via-primary/85 to-primary/40" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-medium tracking-wide text-primary-foreground/80 uppercase">
              Homes across Thailand
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Find a place that feels like home
            </h1>
            <p className="text-lg text-primary-foreground/85">
              Browse houses, apartments, land and commercial spaces for sale and rent in Bangkok,
              Chiang Mai, Phuket, Pattaya and Hua Hin.
            </p>
          </div>
          <div className="mt-8 max-w-4xl">
            <HeroSearch />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6">
        <PropertySection
          id="featured-heading"
          title="Featured properties"
          description="Hand-picked listings from our agents."
          query={featured}
          viewAllHref="/properties"
          skeletonCount={3}
          emptyTitle="No featured properties right now"
        />

        <CategoriesSection />

        <PropertySection
          id="latest-heading"
          title="Latest listings"
          description="Fresh on the market."
          query={latest}
          viewAllHref="/properties?sort=newest"
          skeletonCount={3}
        />

        <WhyUsSection />
        <CallToAction />
      </div>
    </>
  )
}

function CategoriesSection() {
  const categories = useCategories(true)
  return (
    <section aria-labelledby="categories-heading" className="space-y-6">
      <div className="space-y-1">
        <h2 id="categories-heading" className="text-2xl font-semibold tracking-tight">
          Browse by category
        </h2>
        <p className="text-muted-foreground">Find exactly the kind of property you need.</p>
      </div>
      {categories.isPending ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5" role="status" aria-label="Loading categories">
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : categories.isError ? (
        <ErrorState title="Couldn't load categories" error={categories.error} onRetry={() => categories.refetch()} />
      ) : categories.data.length === 0 ? null : (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.data.map((category) => {
            const Icon = CATEGORY_ICONS[category.id]
            return (
              <li key={category.id}>
                <Link
                  to={`/properties?propertyType=${category.id}`}
                  className="flex h-full flex-col gap-3 rounded-xl border bg-card p-5 transition-colors outline-none hover:border-primary hover:bg-primary/5 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold">{category.label}</span>
                  <span className="text-sm text-muted-foreground">{category.description}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

const REASONS = [
  { icon: BadgeCheck, title: "Verified listings", text: "Every new listing is reviewed by our team before it goes live." },
  { icon: Handshake, title: "Trusted local agents", text: "Talk directly to experienced agents who know the neighbourhood." },
  { icon: ShieldCheck, title: "Clear pricing", text: "Prices in Thai baht, with monthly rent shown up front. Switch currency any time." },
]

function WhyUsSection() {
  return (
    <section aria-labelledby="why-heading" className="space-y-6">
      <h2 id="why-heading" className="text-2xl font-semibold tracking-tight">
        Why House For All
      </h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {REASONS.map((reason) => (
          <li key={reason.title} className="space-y-2 rounded-xl border p-5">
            <reason.icon className="size-6 text-primary" aria-hidden="true" />
            <h3 className="font-semibold">{reason.title}</h3>
            <p className="text-sm text-muted-foreground">{reason.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function CallToAction() {
  const { user } = useAuth()
  const isAgent = canAccessDashboard(user)
  return (
    <section
      aria-labelledby="cta-heading"
      className="flex flex-col items-start gap-6 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12"
    >
      <div className="space-y-2">
        <Building2 className="size-8" aria-hidden="true" />
        <h2 id="cta-heading" className="text-2xl font-semibold">
          {isAgent ? "Ready to add a new listing?" : "Are you a real estate agent?"}
        </h2>
        <p className="max-w-xl text-primary-foreground/85">
          {isAgent
            ? "Publish your property in minutes and start receiving inquiries."
            : "List your properties on House For All and reach buyers and tenants across Thailand."}
        </p>
      </div>
      <Link
        to={isAgent ? "/dashboard/properties/new" : user ? "/properties" : "/register"}
        className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "h-11 px-5")}
      >
        {isAgent ? "Add a property" : user ? "Browse properties" : "Create an account"}
        <ArrowRight aria-hidden="true" />
      </Link>
    </section>
  )
}
