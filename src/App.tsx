import { useState, useEffect } from "react";
import { Globe, Phone, Package, BarChart3, TrendingUp } from "lucide-react";
import type { Organization } from "./types";
import organizationService from "./services/organizationService";
import {
  Header,
  CategoryFilter,
  ProductGrid,
  LoadingSpinner,
  ErrorMessage,
} from "./components";

const ORG_ID = "cmczze5vw000dnl01lqqukpp2";

function App() {
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrganization = async () => {
    try {
      setLoading(true);
      setError(null);
      const orgData = await organizationService.getOrganization(ORG_ID);
      setOrganization(orgData);
    } catch (err) {
      setError("Failed to load organization data. Please try again later.");
      console.error("Error fetching organization:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganization();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchOrganization} />;
  }

  if (!organization) {
    return <ErrorMessage message='Organization data not found.' />;
  }

  return (
    <div className='min-h-screen bg-brutal-accent'>
      {/* Header */}
      <Header organization={organization} />

      {/* Main Content */}
      <main className='container mx-auto px-6 py-12'>
        {/* Statistics Bar */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-16'>
          <div className='bg-brutal-primary border-4 border-brutal-black shadow-brutal-xl p-8 text-center group hover:shadow-brutal-2xl transition-all duration-100 hover:transform hover:-translate-y-2 hover:rotate-1'>
            <div className='flex items-center justify-center mb-4'>
              <BarChart3 className='w-12 h-12 text-brutal-black' />
            </div>
            <div className='font-brutal text-5xl font-black mb-3 text-brutal-black transform -skew-x-3'>
              {organization.categories.length}
            </div>
            <div className='font-mono text-sm font-black text-brutal-black uppercase tracking-wide'>
              Categories Available
            </div>
          </div>

          <div className='bg-brutal-secondary border-4 border-brutal-black shadow-brutal-xl p-8 text-center group hover:shadow-brutal-2xl transition-all duration-100 hover:transform hover:-translate-y-2 hover:-rotate-1'>
            <div className='flex items-center justify-center mb-4'>
              <Package className='w-12 h-12 text-brutal-white' />
            </div>
            <div className='font-brutal text-5xl font-black mb-3 text-brutal-white transform skew-x-3'>
              {organization.products.filter((p) => p.isPublished).length}
            </div>
            <div className='font-mono text-sm font-black text-brutal-white uppercase tracking-wide'>
              Products Listed
            </div>
          </div>

          <div className='bg-brutal-success border-4 border-brutal-black shadow-brutal-xl p-8 text-center group hover:shadow-brutal-2xl transition-all duration-100 hover:transform hover:-translate-y-2 hover:rotate-1'>
            <div className='flex items-center justify-center mb-4'>
              <TrendingUp className='w-12 h-12 text-brutal-black' />
            </div>
            <div className='font-brutal text-5xl font-black mb-3 text-brutal-black transform -skew-x-3'>
              {organization.products
                .filter((p) => p.isPublished)
                .reduce((total, product) => {
                  const variantStock = product.variants.reduce(
                    (sum, variant) => sum + variant.stock,
                    0
                  );
                  return total + (variantStock || product.stock);
                }, 0)}
            </div>
            <div className='font-mono text-sm font-black text-brutal-black uppercase tracking-wide'>
              Items In Stock
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          categories={organization.categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Products Grid */}
        <ProductGrid
          products={organization.products}
          selectedCategory={selectedCategory}
        />
      </main>

      {/* Footer */}
      <footer className='bg-brutal-black text-brutal-white border-t-6 border-brutal-white mt-20'>
        <div className='container mx-auto px-6 py-12'>
          <div className='flex flex-col md:flex-row justify-between items-center gap-8'>
            <div className='flex items-center gap-6'>
              <div className='w-16 h-16 bg-brutal-accent border-4 border-brutal-white shadow-brutal flex items-center justify-center transform rotate-3'>
                <span className='font-brutal text-2xl font-black text-brutal-black -rotate-3'>
                  {organization.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className='text-left'>
                <div className='font-brutal text-2xl font-black text-brutal-white uppercase transform -skew-x-2'>
                  {organization.name}
                </div>
                <div className='font-mono text-sm text-brutal-white font-bold uppercase tracking-wide'>
                  Professional E-commerce Platform
                </div>
              </div>
            </div>

            <div className='flex gap-4 text-sm font-mono'>
              {organization.domain && (
                <a
                  href={organization.domain.trim()}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='bg-brutal-success text-brutal-black px-4 py-3 border-3 border-brutal-white shadow-brutal font-black uppercase hover:transform hover:translate-x-1 hover:translate-y-1 hover:shadow-brutal-sm transition-all duration-100 flex items-center gap-2'
                >
                  <Globe className='w-4 h-4' />
                  WEBSITE
                </a>
              )}
              <div className='bg-brutal-primary text-brutal-white px-4 py-3 border-3 border-brutal-white shadow-brutal font-black uppercase flex items-center gap-2 transform -rotate-1'>
                <Phone className='w-4 h-4' />
                {organization.contact}
              </div>
            </div>
          </div>

          <div className='mt-8 pt-6 border-t-3 border-brutal-white'>
            <p className='font-mono text-sm text-brutal-white font-bold uppercase tracking-wide text-center'>
              © {new Date().getFullYear()} {organization.name}. Built with
              FinAssist Platform.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
