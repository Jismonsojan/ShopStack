import { useProduct } from "../hooks/useProducts";
import LoadingSpinner from "../components/LoadingSpinner";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router";
import { PackageIcon, SparklesIcon } from "lucide-react";
import { SignInButton } from "@clerk/react";

const HomePage = () => {
  const { data: products, isLoading, error } = useProduct();

  if (isLoading) return <LoadingSpinner />;

  if (error) {
    return (
      <div role="alert" className="alert alert-error">
        <span>Something went wrong. Please refresh the page.</span>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="w-full min-h-[500px] mt-3 bg-linear-to-br from-base-300 via-base-200 overflow-hidden rounded-box">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row w-full min-h-[500px] gap-0">
          {/* Hero Content */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start text-center lg:text-left p-8 lg:p-12">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              Share your <span className="text-primary">Products</span>
            </h1>

            <p className="py-4 text-base-content/60">
              Upload, discover, and connect with creators.
            </p>

            <SignInButton mode="modal">
              <button className="btn btn-primary">
                <SparklesIcon className="size-4" />
                Start Selling
              </button>
            </SignInButton>
          </div>

          {/* Hero Image */}
          <div className="relative w-full lg:w-1/2 h-[300px] lg:h-[500px]">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-110" />

            <img
              src="/hero_img.png"
              alt="Creator"
              className="relative w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="w-full max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
          <PackageIcon className="size-5 text-primary" />
          All Products
        </h2>

        {!products || products.length === 0 ? (
          <div className="card bg-base-300">
            <div className="card-body items-center text-center py-16">
              <PackageIcon className="size-16 text-base-content/20" />

              <h3 className="card-title text-base-content/50">
                No products yet
              </h3>

              <p className="text-base-content/40 text-sm">
                Be the first to share something.
              </p>

              <Link to="/create" className="btn btn-primary btn-sm mt-2">
                Create Product
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;