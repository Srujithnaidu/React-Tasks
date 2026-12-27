import { createRoot } from 'react-dom/client';
import CounterComponent from '../Tasks/CounterApplication/Counter';
import '../Tasks/CounterApplication/counter.css';

createRoot(document.getElementById('root')).render(
  <CounterComponent />
);