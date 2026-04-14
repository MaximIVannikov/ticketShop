import Header from './components/layout/Header';
import EventPage from './pages/EventPage';

const App: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />
            <EventPage />
        </div>
    );
};

export default App;
