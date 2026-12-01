import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';

export function NotFoundPage() {
  return (
    <EmptyState
      title="404: page not found"
      text="The page you are looking for does not exist."
      action={
        <Link to="/products" className="btn btn-primary">
          Go to products
        </Link>
      }
    />
  );
}
