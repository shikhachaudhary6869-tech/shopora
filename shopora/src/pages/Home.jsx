import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import CategoryFilter from '../components/CategoryFilter';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import SortDropdown from '../components/SortDropdown';
import { useFetch } from '../hooks/useFetch';
import { ALL_CATEGORIES, useProducts } from '../hooks/useProducts';
import { useWishlist } from '../hooks/useStore';
import { paths } from '../services/api';
import { filterAndSort } from '../utils/filterProducts';
import '../styles/Home.css';

const DEFAULTS = { q: '', category: ALL_CATEGORIES, sort: 'default', wishlist: '' };

function Home() {
  // Filters live in the URL, so they survive a refresh and the Back button.
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? DEFAULTS.q;
  const category = params.get('category') ?? DEFAULTS.category;
  const sort = params.get('sort') ?? DEFAULTS.sort;
  const wishlistOnly = params.get('wishlist') === '1';

  const all = useProducts();
  const selected = useProducts(category);
  const categories = useFetch(paths.categories);
  const { wishlist } = useWishlist();

  const setFilter = (name, value) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value === DEFAULTS[name]) next.delete(name);
        else next.set(name, value);
        return next;
      },
      { replace: true, state: { keepScroll: true } },
    );
  };

  const visible = filterAndSort(selected.products, {
    query,
    sort,
    onlyIds: wishlistOnly ? wishlist : null,
  });

  const featured = [...all.products]
    .sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0))
    .slice(0, 4);

  const retryList = () => {
    selected.retry();
    if (all.error) all.retry();
    if (categories.error) categories.retry();
  };

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <p className="eyebrow">New season, new finds</p>
            <h1>Discover Your <span>Everyday Favorites</span></h1>
            <p>Fashion, jewelry and electronics in one place. Browse, compare and fill your cart in a few clicks.</p>
            <Link to="/#products" className="button button--primary button--large">
              Shop Now <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero__showcase">
            {featured.slice(0, 3).map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="hero__tile" aria-label={product.title}>
                <img src={product.image} alt="" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {!all.error && (
        <section className="container section">
          <div className="section__heading">
            <p className="eyebrow">Top rated</p>
            <h2>Featured Products</h2>
          </div>
          {all.loading ? <Loader count={4} /> : <ProductGrid products={featured} />}
        </section>
      )}

      <section className="container section" id="products">
        <div className="section__heading">
          <p className="eyebrow">Shop the collection</p>
          <h2>All Products</h2>
        </div>

        <div className="toolbar">
          <SearchBar value={query} onChange={(value) => setFilter('q', value)} />
          <CategoryFilter
            categories={categories.data ?? []}
            value={category}
            onChange={(value) => setFilter('category', value)}
          />
          <SortDropdown value={sort} onChange={(value) => setFilter('sort', value)} />
          <button
            type="button"
            className={`button button--outline ${wishlistOnly ? 'is-active' : ''}`}
            aria-pressed={wishlistOnly}
            onClick={() => setFilter('wishlist', wishlistOnly ? '' : '1')}
          >
            <Heart size={16} aria-hidden="true" /> Wishlist ({wishlist.length})
          </button>
        </div>

        {selected.loading && <Loader />}
        {(selected.error || categories.error) && <ErrorMessage onRetry={retryList} />}
        {!selected.loading && !selected.error && (
          <>
            <p className="result-count" role="status">
              Showing {visible.length} of {selected.products.length} products
            </p>
            {visible.length > 0 ? (
              <ProductGrid products={visible} />
            ) : (
              <div className="state-box">
                <h3>No products found</h3>
                <p>Try a different search or category.</p>
                <button type="button" className="button button--primary" onClick={() => setParams({}, { replace: true, state: { keepScroll: true } })}>
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}

export default Home;
