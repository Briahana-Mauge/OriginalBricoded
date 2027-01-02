import React, { useState, useEffect } from 'react'
import { FaArrowUp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import BriListens from '../images/projects/brilistens-collection.jpg';
import Endeavor from '../images/projects/endeavor.jpg';
import Pokemon from '../images/projects/pokemon-v1.1.0.jpg';
import ColorClock from '../images/projects/clock-v1.1.0.jpg';
import Holding from '../images/projects/holding.jpg';
import BriFlix from '../images/projects/briflix.jpg';
import Twitter from '../images/projects/twitter.jpg';
import logoBlueYellow from '../logo_home.png';
import logoYellow from '../empty_yellow.PNG';
import logoBlack from '../logoBlack.svg';
import '../CSS/Projects.css';
import { readChoice } from './HomeSwitch';

const featured = {
    title: 'Endeavor',
    img: Endeavor,
    alt: 'Endeavor dashboard',
    links: [
        ['Demo', 'https://youtu.be/oaP1JNZTj6Q'],
        ['Code', 'https://github.com/Briahana-Mauge/Endeavor'],
    ],
};

const newest = {
    title: 'BriListens',
    img: BriListens,
    alt: 'The BriListens collection page, with album covers in CD cases and a search box and filters above them',
    links: [
        ['Visit the site', 'https://brilistens.bricoded.com/?utm_source=bricoded'],
        ['See the code', 'https://github.com/Briahana-Mauge/BriListens'],
    ],
};

const live = [
    {
        title: "Bri's PokéBattles",
        img: Pokemon,
        alt: 'Pokemon battle simulator screen',
        text: 'Call up two fighters, hit Battle, and see who comes out on top. Then run it back, because a rematch can flip the winner.',
        links: [
            ['Live', 'https://bris-pokebattles.netlify.app/'],
            ['Code', 'https://github.com/Briahana-Mauge/Pokemon-Simulator'],
        ],
    },
    {
        title: "Bri's Color Clock",
        img: ColorClock,
        alt: "Bri's Color Clock showing 1:07:58 PM on a bright purple screen",
        text: 'What color is it right now? Watch the time of day paint the screen, shifting shade by shade as the clock ticks.',
        links: [
            ['Live', 'https://briscolorclock.netlify.app/'],
            ['Code', 'https://github.com/Briahana-Mauge/Bris-Color-Clock'],
        ],
    },
];

const more = [
    {
        title: 'holDING',
        img: Holding,
        alt: 'holDING group page with posts',
        text: 'A full-stack social network made of micro social networks that intersect at the users, for the users.',
        links: [['Code', 'https://github.com/Briahana-Mauge/holDING']],
    },
    {
        title: 'BriFlix',
        img: BriFlix,
        alt: 'BriFlix list of shows',
        text: "A TV show watchlist for binge-watchers. Add what you're watching, see who else is hooked, and trade comments.",
        links: [['Code', 'https://github.com/Briahana-Mauge/BriFlix']],
    },
    {
        title: 'Twitter Clone',
        img: Twitter,
        alt: 'Twitter clone home page',
        text: "Twitter's 2019 homepage, rebuilt with just HTML and CSS and made to fit different screen sizes.",
        links: [
            ['Live', 'https://briahana-mauge.github.io/Twitter-Clone/'],
            ['Code', 'https://github.com/Briahana-Mauge/Twitter-Clone'],
        ],
    },
];

const Buttons = ({ title, links }) => (
    <div className='work-buttons'>
        {links.map(([label, url]) => (
            <a
                key={label}
                className={/code/i.test(label) ? 'work-btn work-btn-outline' : 'work-btn work-btn-solid'}
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`${label}: ${title}`}
            >{label}</a>
        ))}
    </div>
);

const Card = ({ project }) => (
    <div className='work-card'>
        <img src={project.img} alt={project.alt} />
        <div className='work-card-body'>
            <h2>{project.title}</h2>
            <p>{project.text}</p>
            <Buttons title={project.title} links={project.links} />
        </div>
    </div>
);

// Round button that appears once you scroll down
export const ScrollUp = () => {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const onScroll = () => setShow(window.pageYOffset > 100);
        onScroll();
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    if (!show) return null;
    return (
        <button
            type='button'
            className='work-top'
            aria-label='Back to top'
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        ><FaArrowUp aria-hidden='true' /></button>
    );
};

const Projects = () => {
    const [showStory, setShowStory] = useState(false);
    // Follows the look chosen with the home page switch
    const retro = readChoice();

    return (
        <div className={retro ? 'work work-retro' : 'work'}>
            {!retro && <div className='work-accent work-accent-right' aria-hidden='true' />}
            {!retro && <div className='work-accent-bottom' aria-hidden='true' />}

            {/* Retro: yellow on the blue bar, black on the yellow phone background */}
            <Link to='/' className='work-logo' aria-label='BriCoded home'>
                <picture>
                    {retro && <source media='(max-width: 850px)' srcSet={logoBlack} />}
                    <img src={retro ? logoYellow : logoBlueYellow} alt='' />
                </picture>
            </Link>

            {/* Wide screens only; smaller screens use the side menu */}
            <nav className='work-nav'>
                {[['/', 'Home'], ['/projects', 'Projects'], ['/days-of-code', 'Days of Code']].map(([path, name]) => (
                    <Link key={path} to={path} aria-current={path === '/projects' ? 'page' : undefined}>
                        <i className='work-crown' aria-hidden='true' />
                        <span>{name}</span>
                    </Link>
                ))}
            </nav>

            <div className='work-body'>
                <h1>My newest build</h1>

                <div className='work-featured work-newest'>
                    <img src={newest.img} alt={newest.alt} />
                    <div className='work-featured-text'>
                        <span className='work-tag'>FEATURED PROJECT</span>
                        <h2>{newest.title} <small className='work-date'>Launched January 1, 2027</small></h2>
                        <p className='work-lead'><strong>My CD collection, turned into a website you can listen to.</strong></p>
                        <p className='work-lead'>A living catalogue of the CDs I own. Play previews, see my favorites, explore the stats, and tell me what to listen to next.</p>
                        <button
                            type='button'
                            className='work-story-toggle'
                            aria-expanded={showStory}
                            aria-controls='brilistens-story'
                            onClick={() => setShowStory(!showStory)}
                        >{showStory ? 'Hide the story' : 'The story behind it'} <span aria-hidden='true'>{showStory ? '\u2212' : '+'}</span></button>
                        <p id='brilistens-story' className='work-story' hidden={!showStory}>I was talking to my brother about replacing the CDs I had when I was younger. Along the way, I accidentally bought an album I already owned. Twice! My CDs live in a binder, but I'm usually online when I'm shopping for more. So I built BriListens to keep track, with a 2000s look: silver chrome, glossy buttons, and a disc sliding out of every case. Now I can check before it happens a third time.</p>
                        <p className='work-meta'>React, TypeScript, Vite, Firebase, Netlify</p>
                        <Buttons title={newest.title} links={newest.links} />
                    </div>
                </div>

                <h2 className='work-section'>My bootcamp builds</h2>

                <div className='work-featured'>
                    <img src={featured.img} alt={featured.alt} />
                    <div className='work-featured-text'>
                        <span className='work-tag'>CAPSTONE PROJECT</span>
                        <h2>{featured.title}</h2>
                        <p className='work-lead'>A full-stack volunteer management app that helps an organization stay engaged with its community of industry volunteers.</p>
                        <p className='work-meta'>Built with a team of three. Presented June 2020.<br />React, Node.js, Express, PostgreSQL, AWS S3, Chart.js, SendGrid, Google Calendar</p>
                        <Buttons title={featured.title} links={featured.links} />
                    </div>
                </div>

                <div className='work-pair'>
                    {live.map(project => <Card key={project.title} project={project} />)}
                </div>
                <div className='work-trio'>
                    {more.map(project => <Card key={project.title} project={project} />)}
                </div>
            </div>
            <ScrollUp />
        </div>
    )
}

export default Projects;
