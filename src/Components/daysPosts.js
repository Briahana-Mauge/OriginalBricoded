// The Days of Code posts. Add a new one anywhere in the list: the page sorts by date.
// `hidden: true` on a comment blacks out the name, so don't type other people's names here.
// Give each different commenter on a post their own `person` number (1 to 3) to color their bar.
import day26 from '../images/days/day26.jpg';
import day61 from '../images/days/day61.mp4';
import day61Poster from '../images/days/day61-poster.jpg';
import day66 from '../images/days/day66.jpg';
import day66Comment from '../images/days/day66-comment.jpg';
import pokemon from '../images/projects/pokemon.jpg';

const posts = [
    {
        date: '2019-07-20',
        text: 'Day 26: Rubberducking',
        tags: '#100DaysOfCode',
        after: '(Anyone wanna buy a cheetahprint duck?..this is the closest I could get for now lol)',
        media: { type: 'image', src: day26, alt: 'A yellow rubber duck with a cheetah style spotted print on a desk', tall: true },
        likes: 3,
    },
    {
        date: '2019-07-28',
        text: 'Day 34: Constructor functions will be the death of me😭   Why is it not clicking 😢',
        tags: '#100DaysOfCode',
        likes: 2,
    },
    {
        date: '2019-08-03',
        text: 'Day 40: I made my first project!  💃🏽\n\nAnyone wanna play hangman?',
        tags: '#100DaysOfCode #OwnYourPursuit',
        media: { type: 'gif', src: 'https://gifdb.com/images/branded/high/excited-heavenly-jol-grscld0npt5bnph0.gif', alt: 'Celebration GIF: a little girl excitedly pumping both fists' },
        reposts: 1,
        likes: 7,
        comments: [
            { hidden: true, person: 1, date: 'Aug 3, 2019', gif: { src: 'https://gifdb.com/images/branded/high/safaree-samuels-game-time-vflx4e7uvvywu4du.gif', alt: 'GIF of a man in a red shirt saying "Game time"' } },
            { hidden: true, person: 2, date: 'Aug 3, 2019', text: 'a genius' },
            { date: 'Aug 3, 2019', text: 'I wish.   It still need work lol' },
        ],
    },
    {
        date: '2019-08-24',
        text: 'Day 61: new task was to build a web version of the hangman game. If anyone knows how to control <IMG> tags using JS so they change for each wrong guess...please help!',
        tags: '#100DaysOfCode #hangman #javascript #CSS #HTML',
        media: { type: 'video', src: day61, poster: day61Poster, alt: 'Screen recording of my hangman game, Balloon Pop: one round won and one lost' },
        reposts: 3,
        likes: 9,
        comments: [
            { hidden: true, person: 1, date: 'Aug 24, 2019', text: 'How do you want the img tags to change?' },
            { date: 'Aug 24, 2019', text: 'Change mighve been the wrong word. But I have 6 IMG tags w/ different pics. I am trying to swap them out each time a user guesses an incorrect letter' },
            { hidden: true, person: 2, date: 'Aug 24, 2019', text: 'Depends on the images but you can just change the image tags display properties or opacity with JS based on the number of wrong answers as an index' },
        ],
    },
    {
        date: '2019-08-29',
        text: "Day 66: Was assigned a weekly new project today..let's see how it goes 🤞🏽",
        tags: '#100DaysOfCode #JavaScript #CSS #HTML',
        media: { type: 'image', src: day66, alt: 'Laptop screen showing the Unit 2 CSS assignment: recreate the Twitter homepage with only HTML and CSS' },
        reposts: 4,
        likes: 18,
        comments: [
            { date: 'Aug 29, 2019', text: 'Hmmmmm?🤔🤔', image: { src: day66Comment, alt: 'Two identical Twitter browser tabs circled in purple, captioned: Which is real, which is fake?' } },
            { hidden: true, person: 1, date: 'Feb 22, 2020', text: 'Probably the second is fake.' },
            { date: 'Feb 22, 2020', text: 'Nope' },
            { hidden: true, person: 1, date: 'Feb 22, 2020', text: 'Really? Lol. Though you may use the first one as a reference and the second would be the localhost. Anyways I tried lol' },
        ],
    },
    {
        date: '2019-09-19',
        text: 'Day 87: I\'ll show the finished Twitter project later. My new assignment (due tomorrow 🥴) is pick two random Pokemon [using APIs], have them "battle", and make one win. I have to show name/stats/moves/ history. this is what I have so far:',
        tags: '#100DaysOfCode #OwnYourPursuit',
    },
    {
        date: '2019-09-20',
        text: "(forgot to include the video🤦🏽‍♀️)\nDay 88: what an improvement from yesterday🙌🏽...still not done yet. Maybe APIs aren't so bad after all🤷🏽‍♀️",
        tags: '#Pokemon #womenintech #100DaysOfCode #javascript',
    },
    {
        date: '2019-09-29',
        text: 'Day 97: I have no media queries but my project is 90% done!',
        tags: '#Pokemon #WomenInTech #100DaysOfCode #codeNewbie',
        media: { type: 'link', src: pokemon, alt: 'Pokemon battle simulator screen', label: "See the project: Bri's PokéBattles", url: 'https://bris-pokebattles.netlify.app/' },
    },
];

export default posts;
