import Followers from '../../follows/followers/Followers';
import Following from '../../follows/following/Following';
import Footer from '../footer/Footer';
import Header from '../header/Header';
import './Layout.css';

export default function Layout () {
    return (
        <div className='Layout'>
            <header>
               <Header/>
            </header>
            <aside>
               <Followers/>
            </aside>
            <aside>
                <Following />
            </aside>
            <main>
                Profile | Feed
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    );
}