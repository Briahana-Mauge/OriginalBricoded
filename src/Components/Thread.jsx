import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom';
import posts from './daysPosts';
import { readChoice } from './HomeSwitch';
import { ScrollUp } from './Projects';
import logoBlueYellow from '../logo_home.png';
import logoYellow from '../empty_yellow.PNG';
import crown from '../crown_home.png';
import '../CSS/Thread.css';
import '../CSS/Days.css';

const SORT_KEY = 'bricoded-days-sort';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const readNewestFirst = () => {
    try { return window.localStorage.getItem(SORT_KEY) === 'newest'; }
    catch (e) { return false; }
};

const prettyDate = iso => {
    const [y, m, d] = iso.split('-').map(Number);
    return `${MONTHS[m - 1]} ${d}, ${y}`;
};

// June 25, 2019 (the first day of bootcamp) is Day 1
const dayNumber = () => {
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.floor((today - Date.UTC(2019, 5, 25)) / 86400000) + 1;
};

const reducedMotion = () =>
    !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

// A GIF can't be paused, so visitors can hide it instead
const Gif = ({ src, alt, source = 'GIFDB', sourceUrl = 'https://gifdb.com' }) => {
    const [show, setShow] = useState(() => !reducedMotion());
    return (
        <div className='days-gif'>
            {show ? <img src={src} alt={alt} /> : <p className='days-gif-alt'>{alt}</p>}
            <div>
                <button type='button' className='days-text-button' onClick={() => setShow(!show)}>{show ? 'Hide GIF' : 'Show GIF'}</button>
                <a href={sourceUrl} target='_blank' rel='noopener noreferrer'>via {source}</a>
            </div>
        </div>
    );
};

const Video = ({ src, poster, alt }) => {
    const ref = useRef(null);
    useEffect(() => {
        const video = ref.current;
        // Browsers only autoplay muted video, and React 16 doesn't reliably set `muted`
        video.muted = true;
        if (reducedMotion()) return undefined;
        const play = () => {
            const playing = video.play();
            if (playing) playing.catch(() => {});
        };
        if (!window.IntersectionObserver) return undefined;
        // Play only the videos that are on screen
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) play();
            else video.pause();
        }, { threshold: 0.5 });
        observer.observe(video);
        return () => observer.disconnect();
    }, []);
    return <video ref={ref} src={src} poster={poster} aria-label={alt} controls loop playsInline preload='none' />;
};

const Media = ({ media }) => {
    if (media.type === 'youtube') {
        return (
            <iframe
                className='days-youtube'
                src={`https://www.youtube-nocookie.com/embed/${media.id}`}
                title={media.alt}
                loading='lazy'
                allow='encrypted-media; picture-in-picture; fullscreen'
                allowFullScreen
            />
        );
    }
    if (media.type === 'gif') return <Gif src={media.src} alt={media.alt} source={media.source} sourceUrl={media.sourceUrl} />;
    if (media.type === 'images') {
        return (
            <div className='days-photos'>
                {media.items.map(item => <img key={item.alt} className={item.wide ? 'days-photos-wide' : undefined} src={item.src} alt={item.alt} />)}
            </div>
        );
    }
    if (media.type === 'video') return <Video {...media} />;
    return <img className={media.tall ? 'days-photo days-photo-tall' : 'days-photo'} src={media.src} alt={media.alt} />;
};

// An earlier post of mine, shown in a box. Clicking it scrolls to the full post.
const Poll = ({ poll }) => {
    const top = Math.max(...poll.options.map(option => option.percent));
    return (
        <div className='days-poll'>
            {poll.options.map(option => (
                <div key={option.label} className={option.percent === top ? 'days-poll-option days-poll-winner' : 'days-poll-option'}>
                    <span className='days-poll-label'>{option.label}</span>
                    <span>{option.percent}%</span>
                    <span className='days-poll-track'><span style={{ width: `${option.percent}%` }} /></span>
                </div>
            ))}
            <p className='days-poll-total'>{poll.votes} votes · Final results</p>
        </div>
    );
};

const Quote = ({ id }) => {
    const quoted = posts.find(p => p.id === id);
    if (!quoted) return null;
    const jump = e => {
        e.preventDefault();
        document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    return (
        <a className='days-quote' href={`#${id}`} onClick={jump}>
            <span><b>Briahana</b> <span className='days-muted'>@BriCoded · {prettyDate(quoted.date)}</span></span>
            <span className='days-quote-text'>{quoted.text}</span>
        </a>
    );
};

const Post = ({ post }) => {
    const [open, setOpen] = useState(false);
    const total = post.comments ? post.comments.length : 0;
    return (
    <li className='days-post' id={post.id}>
        <span className='days-avatar' aria-hidden='true'><i style={{ backgroundImage: `url(${crown})` }} /></span>
        <div className='days-post-body'>
            <div><b>Briahana</b> <span className='days-muted'>@BriCoded · {prettyDate(post.date)}</span></div>
            <p>{post.text}</p>
            {post.tags && <p className='days-tags'>{post.tags}</p>}
            {post.poll && <Poll poll={post.poll} />}
                {post.quotes && <Quote id={post.quotes} />}
            {post.after && <p>{post.after}</p>}
            {post.media && <Media media={post.media} />}
            {post.link && (
                <p><a className='days-project-link' href={post.link.url} target='_blank' rel='noopener noreferrer'>{post.link.label}</a></p>
            )}
            {(total > 0 || post.likes || post.reposts) && (
                <div className='days-counts days-muted'>
                    {total > 0 && (
                        <button type='button' className='days-comment-toggle' aria-expanded={open} onClick={() => setOpen(!open)}>
                            <span aria-hidden='true'>💬</span> {total} <span className='days-hidden-text'>comments</span>
                        </button>
                    )}
                    {post.reposts && <span><span aria-hidden='true'>⟲</span> {post.reposts} <span className='days-hidden-text'>reposts</span></span>}
                    {post.likes && <span><span aria-hidden='true'>♡</span> {post.likes} <span className='days-hidden-text'>likes</span></span>}
                </div>
            )}
            {open && post.comments.map((comment, i) => (
                <div className={comment.person ? `days-comment days-person-${comment.person}` : 'days-comment'} key={i}>
                    {comment.hidden
                        ? <span className='days-redacted'><span className='days-hidden-text'>Name hidden, person {comment.person}</span></span>
                        : <b>{comment.name || 'Briahana'}</b>}
                    {comment.from && <span className='days-muted'> on {comment.from}</span>}
                    {comment.quoted && <span className='days-muted'> quoted this</span>}
                    {comment.date && <span className='days-muted'> · {comment.date}</span>}
                    {comment.text && <p>{comment.text}</p>}
                    {comment.image && <img className={comment.image.wide ? 'days-comment-image days-comment-image-wide' : 'days-comment-image'} src={comment.image.src} alt={comment.image.alt} />}
                    {comment.gif && <Gif {...comment.gif} />}
                </div>
            ))}
        </div>
    </li>
    );
};

const SortSwitch = ({ className, newestFirst, onChange }) => (
    <div className={`days-sort ${className}`} role='group' aria-label='Sort posts'>
        <button type='button' aria-pressed={!newestFirst} onClick={() => onChange(false)}>Oldest first</button>
        <button type='button' aria-pressed={newestFirst} onClick={() => onChange(true)}>Newest first</button>
    </div>
);

const Thread = () => {
    // Follows the look chosen with the home page switch
    const retro = readChoice();
    const [newestFirst, setNewestFirst] = useState(readNewestFirst);
    const [more, setMore] = useState(false);

    const sort = newest => {
        try { window.localStorage.setItem(SORT_KEY, newest ? 'newest' : 'oldest'); }
        catch (e) { /* storage blocked: the switch still works for this visit */ }
        setNewestFirst(newest);
    };

    // Reversing the whole list also flips posts that share a date
    const sorted = [...posts].sort((a, b) => a.date.localeCompare(b.date));
    if (newestFirst) sorted.reverse();

    return (
        <div className={retro ? 'days days-retro' : 'days'}>
            {!retro && <div className='days-accent' aria-hidden='true' />}
            {!retro && <div className='days-accent-bottom' aria-hidden='true' />}

            <Link to='/' className='days-logo' aria-label='BriCoded home'>
                <img src={retro ? logoYellow : logoBlueYellow} alt='' />
            </Link>

            {/* Wide screens only; smaller screens use the side menu */}
            <nav className='days-nav'>
                {[['/', 'Home'], ['/projects', 'Projects'], ['/days-of-code', 'Days of Code']].map(([path, name]) => (
                    <Link key={path} to={path} aria-current={path === '/days-of-code' ? 'page' : undefined}>
                        <i className='days-crown' aria-hidden='true' />
                        <span>{name}</span>
                    </Link>
                ))}
            </nav>

            <div className='days-layout'>
                <header className='days-intro'>
                    <h1><span>Days of Code</span></h1>
                    <p className='days-years'>2019 to {new Date().getFullYear()}</p>
                    <p className='days-tagline'>The days that made me a full-stack software engineer. Still counting.</p>
                    <p>This started as my #100DaysOfCode journey while I was a student in a full stack web bootcamp. Day 1 was my first day of bootcamp, though I didn't start documenting until later. Then I kept going, and somewhere along the way I lost count of the days. Since graduating, I've checked in here and there from my first job in tech and my current one.</p>
                    <p>Some posts don't even have a day number. The loop kept running, but the counter gave up. 🤣 Enjoy the journey, and don't mind the gaps. Tap 💬 to check out the comments left on some posts.</p>
                    <button type='button' className='days-text-button days-more' aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Show less' : 'Read more'}</button>
                    <p className={more ? 'days-note days-note-open' : 'days-note'}>This page used to be an embedded Twitter collection. Twitter retired that feature, then became X, so I did what felt right and built my own.</p>
                    <SortSwitch className='days-sort-side' newestFirst={newestFirst} onChange={sort} />
                </header>

                <main className='days-feed'>
                    <p className='days-banner'>Day 1 was June 25, 2019. Today makes {dayNumber().toLocaleString('en-US')} days that I've been in the world of tech, so #100DaysOfCode was a lowball. 🤣</p>
                    <SortSwitch className='days-sort-top' newestFirst={newestFirst} onChange={sort} />
                    <ol>
                        {sorted.map(post => <Post key={post.date + post.text} post={post} />)}
                    </ol>
                </main>
            </div>
            <ScrollUp />
        </div>
    )
}

export default Thread;
