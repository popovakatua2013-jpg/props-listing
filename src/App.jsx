import Listing from './components/Listing';
import etsyData from './data/etsy.json';

export default function App() {
  return <Listing items={etsyData} />;
}
