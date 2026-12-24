// The Days of Code posts. Add a new one anywhere in the list: the page sorts by date.
// `hidden: true` on a comment blacks out the name, so don't type other people's names here.
// Use `name` only for someone who is meant to be shown, and `from` for where it was said.
// `person` colors the bar. It belongs to one commenter across all posts: reuse their number
// when they come back. 1 to 10 are taken, so add a color in Days.css for anyone new.
import day26 from '../images/days/day26.jpg';
import day61 from '../images/days/day61.mp4';
import day61Poster from '../images/days/day61-poster.jpg';
import day66 from '../images/days/day66.jpg';
import day66Comment from '../images/days/day66-comment.jpg';
import day43 from '../images/days/day43.mp4';
import day43Poster from '../images/days/day43-poster.jpg';
import day87 from '../images/days/day87.mp4';
import day87Poster from '../images/days/day87-poster.jpg';
import day88 from '../images/days/day88.mp4';
import day88Poster from '../images/days/day88-poster.jpg';
import day97 from '../images/days/day97.mp4';
import day97Poster from '../images/days/day97-poster.jpg';
import day105 from '../images/days/day105.mp4';
import day105Poster from '../images/days/day105-poster.jpg';
import day146 from '../images/days/day146.mp4';
import day146Poster from '../images/days/day146-poster.jpg';
import day46 from '../images/days/day46.jpg';
import day98 from '../images/days/day98.jpg';
import day100 from '../images/days/day100.jpg';
import day124 from '../images/days/day124.jpg';
import day148 from '../images/days/day148.jpg';
import day156 from '../images/days/day156.jpg';
import day162 from '../images/days/day162.jpg';
import day163 from '../images/days/day163.jpg';
import day195 from '../images/days/day195.mp4';
import day195Poster from '../images/days/day195-poster.jpg';
import day199 from '../images/days/day199.jpg';
import day200 from '../images/days/day200.mp4';
import day200Poster from '../images/days/day200-poster.jpg';
import day171 from '../images/days/day171.mp4';
import day171Poster from '../images/days/day171-poster.jpg';
import day172 from '../images/days/day172.mp4';
import day172Poster from '../images/days/day172-poster.jpg';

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
            { hidden: true, person: 4, date: 'Aug 24, 2019', text: 'How do you want the img tags to change?' },
            { date: 'Aug 24, 2019', text: 'Change mighve been the wrong word. But I have 6 IMG tags w/ different pics. I am trying to swap them out each time a user guesses an incorrect letter' },
            { hidden: true, person: 5, date: 'Aug 24, 2019', text: 'Depends on the images but you can just change the image tags display properties or opacity with JS based on the number of wrong answers as an index' },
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
            { hidden: true, person: 6, date: 'Feb 22, 2020', text: 'Probably the second is fake.' },
            { date: 'Feb 22, 2020', text: 'Nope' },
            { hidden: true, person: 6, date: 'Feb 22, 2020', text: 'Really? Lol. Though you may use the first one as a reference and the second would be the localhost. Anyways I tried lol' },
        ],
    },
    {
        date: '2019-09-19',
        text: 'Day 87: I\'ll show the finished Twitter project later. My new assignment (due tomorrow 🥴) is pick two random Pokemon [using APIs], have them "battle", and make one win. I have to show name/stats/moves/ history. this is what I have so far:',
        tags: '#100DaysOfCode #OwnYourPursuit',
        media: { type: 'video', src: day87, poster: day87Poster, alt: 'Video of my first PokéBattles version, showing random Pokemon in the battle history' },
        reposts: 2,
        likes: 7,
    },
    {
        date: '2019-09-20',
        text: "(forgot to include the video🤦🏽‍♀️)\nDay 88: what an improvement from yesterday🙌🏽...still not done yet. Maybe APIs aren't so bad after all🤷🏽‍♀️",
        tags: '#Pokemon #womenintech #100DaysOfCode #javascript',
        media: { type: 'video', src: day88, poster: day88Poster, alt: 'Video of the Pokemon simulator showing two fighters and their moves' },
        comments: [
            { hidden: true, person: 7, date: 'Sep 20, 2019', gif: { src: 'https://gifdb.com/images/branded/high/napoleon-dynamite-jon-heder-sweet-reaction-aowkcwgp827ihwei.gif', alt: 'GIF of a young man with curly hair and glasses saying "Sweet!"' } },
        ],
        reposts: 2,
        likes: 4,
    },
    {
        date: '2019-09-29',
        text: 'Day 97: I have no media queries but my project is 90% done!',
        tags: '#Pokemon #WomenInTech #100DaysOfCode #codeNewbie',
        media: { type: 'video', src: day97, poster: day97Poster, alt: 'Video of the Pokemon battle simulator with fighter cards and a battle history' },
        reposts: 5,
        likes: 19,
    },
    {
        date: '2019-08-06',
        text: 'Day 43: enhanced my game',
        tags: '#100DaysOfCode #OwnYourPursuit',
        media: { type: 'video', src: day43, poster: day43Poster, alt: 'Video of my hangman game running in the terminal: one round won and one lost' },
        likes: 6,
        comments: [
            { hidden: true, person: 3, date: 'Aug 6, 2019', text: 'Great work! Keep it up! 😁🥳' },
            { date: 'Aug 7, 2019', text: 'Thanks!!' },
        ],
    },
    {
        date: '2019-08-09',
        text: 'Day 46: Met my mentor today & excited for this new relationship. I also added some last minute changes to my hangman project.',
        tags: '#100DaysOfCode #OwnYourPursuit',
        media: { type: 'image', src: day46, alt: 'The Codecademy sign on a dark wall', tall: true },
        reposts: 2,
        likes: 6,
    },
    {
        date: '2019-09-30',
        text: 'Day 98: finished!',
        tags: '#Pokemon #WomenInTech #100DaysOfCode #codeNewbie',
        media: { type: 'image', src: day98, alt: 'My finished Pokemon Battle Simulator on a laptop screen', tall: true },
        link: { label: "See the project: Bri's PokéBattles", url: 'https://bris-pokebattles.netlify.app/' },
    },
    {
        date: '2019-10-02',
        text: 'Day 100',
        tags: '#BlackTechTwitter #BlackTechPipeline #WomenInTech #WomenInSTEM #100DaysOfCode #OwnYourPursuit #javascript #HTML #CSS #codeNewbie',
        media: { type: 'image', src: day100, alt: 'A whiteboard with a handwritten JavaScript solution and the steps to solve it' },
        reposts: 2,
        likes: 2,
    },
    {
        date: '2019-10-07',
        text: 'Day 105: learned to build my own server. Here\'s a small little project: Get Random User',
        tags: '#WomenWhoCode #DiversifyTech #DevsOfColor #BlackTechTwitter #BlackTechPipeline #WomenInTech #WomenInSTEM #100DaysOfCode #301DaysOfCode #OwnYourPursuit #javascript #HTML #CSS #codeNewbie',
        media: { type: 'video', src: day105, poster: day105Poster, alt: 'Video of my Random User Generator showing a new illustrated person and name on each click' },
        reposts: 7,
    },
    {
        date: '2019-10-26',
        text: 'Day 124: Had whiteboarding practice today.   Was definitely scary but I didn’t do as bad as I thought I would. Feedback I received: I know a lot the data structure used for the question and I just need to be confident in my knowledge',
        tags: '#301DaysOfCode #CodeNewbie #javascript',
        media: { type: 'image', src: day124, alt: 'A tall whiteboard filled with handwritten code and a table tracing through it', tall: true },
        likes: 2,
    },
    {
        date: '2019-11-13',
        text: 'Day 142: Officially a Full Stack Developer!  Completed my first group project which was to create and demo a social media app.   I\'m extremely proud of what my team & I produced in 7 days.',
        tags: '#301DaysOfCode #CodeNewbie #javascript #express #PostgreSQL #CSS #HTML',
        link: { label: 'See the code: holDING', url: 'https://github.com/Briahana-Mauge/holDING' },
        reposts: 2,
        likes: 3,
    },
    {
        date: '2019-11-17',
        text: 'Day 146: I know I aced my assessment.  I also challenged myself to attempt a select tag since it defeated me last assessment.  I won that battle today💪🏽.',
        tags: '#301DaysOfCode #CodeNewbie #javascript #express #PostgreSQL #CSS #HTML',
        media: { type: 'video', src: day146, poster: day146Poster, alt: 'Video of a "Track our sightings" page where picking a researcher from a list shows their sightings' },
        likes: 2,
    },
    {
        date: '2019-11-19',
        text: 'Day 148: Learning React today!  This is kind of interesting. Also, I aced my unit 3 assessment 🎉',
        tags: '#301DaysOfCode #CodeNewbie #javascript #React #JSX #JXML #CSS #HTML',
        media: { type: 'image', src: day148, alt: 'My first React app on a laptop screen, with the heading You Should Learn React', tall: true },
        reposts: 2,
        likes: 4,
        comments: [
            { hidden: true, person: 8, date: 'Nov 20, 2019', text: 'You are the freaking coolest 🙏🏽' },
        ],
    },
    {
        date: '2019-11-21',
        text: 'Day 150: Working on http://codewars.com while I\'m at work (brushing up those JS skills) and I\'m always astonished to see other solutions. I feel like I\'m writing a 100 chapter book comparing the length of my code to theirs hahaha',
        tags: '#301DaysOfCode #CodeNewbie #javascript',
        likes: 2,
    },
    {
        date: '2019-11-27',
        text: 'Day 156: Whats the best way to pass the time while waiting for an oil change?  Practice React!',
        tags: '#301DaysOfCode #JSX #CSS #HTML #React',
        media: { type: 'image', src: day156, alt: 'A laptop with React code and the running page side by side', tall: true },
        likes: 2,
    },
    {
        date: '2019-12-03',
        text: 'Day 162: Yesterday my group and I presented to a group of investors of the software engineering program that I’m in. We were nervous, but nailed that presentation after only having 36 hrs to prepare! 💪🏽',
        tags: '#301DaysOfCode #CodeNewbie #javascript #express #PostgreSQL #CSS #HTML',
        media: { type: 'image', src: day162, alt: 'The holDING welcome screen with Login and New User buttons' },
        reposts: 6,
        likes: 7,
        comments: [
            { hidden: true, person: 9, date: 'Dec 3, 2019', text: "You're going to get it" },
        ],
    },
    {
        date: '2019-12-03',
        text: 'Day 162, the run-through: practicing our demo for holDING, the app behind that 36-hour scramble. 💪🏽',
        tags: '',
        media: { type: 'youtube', id: 'HQ6RMCGjiiA', alt: 'Video of my team rehearsing our holDING demo' },
    },
    {
        date: '2019-12-04',
        text: "Day 163: I walked into class today ready to learn DSAs from a guest lecturer and find out I was picked  to demo a whiteboarding interview in front of the class 😱. I wasn't ready but I pushed through & solved the question",
        tags: '#CodeNewbie #javascript #301DaysOfCode #BlackTechTwitter',
        media: { type: 'image', src: day163, alt: 'A whiteboard showing my worked solution to removing repeated words from a list, with steps and JavaScript code' },
        reposts: 2,
        likes: 6,
        comments: [
            { hidden: true, person: 10, date: 'Dec 4, 2019', gif: { src: 'https://media1.tenor.com/m/ADXz69h33x8AAAAd/kelly-rowland-brush-it-off.gif', alt: 'GIF of Kelly Rowland brushing it off', source: 'Tenor', sourceUrl: 'https://tenor.com/view/kelly-rowland-brush-it-off-whatever-bye-shoo-gif-5575822' } },
            { date: 'Dec 4, 2019', text: "I'm gonna tell them to pick you next lol" },
            { hidden: true, person: 10, date: 'Dec 4, 2019', text: 'Oh nahhhh' },
        ],
    },
    {
        date: '2019-12-04',
        text: 'Day 163, the video: me at the whiteboard, not ready, doing it anyway. 😅',
        tags: '',
        media: { type: 'youtube', id: '3md2-o1BgoE', alt: 'Video of me at the whiteboard modeling a whiteboarding interview in front of my class' },
        comments: [
            { name: 'Sasha Friedenberg', from: 'Slack', date: 'Dec 4, 2019', text: 'Hey I just wanted to say that you did a phenomenal job. You should be super proud!' },
            { from: 'Slack', date: 'Dec 5, 2019', text: "Good morning and thank you! I'm usually nervous for whiteboarding interviews but I was extra nervous since in was in front of an audience.  That being said, I'm glad I stuck with it and pushed through." },
        ],
    },
    {
        date: '2019-12-12',
        text: 'Day 171: Making progress on this calculator! It was daunting at first but now I’m having fun.',
        tags: '#301DaysOfCode #CodeNewbie #BlackTechTwitter #WomenWhoCode #WomenInTech #javascript #React #JSX #CSS #HTML #OwnYourPursuit',
        media: { type: 'video', src: day171, poster: day171Poster, alt: 'Video of my calculator app in progress, with numbers appearing as buttons are clicked' },
        likes: 2,
    },
    {
        date: '2019-12-13',
        text: 'Day 172: It’s Done! The AC & C button switches how it should, you can chain equations, & it’s not broken (like google’s😱) when you divide by 0!',
        tags: '#301DaysOfCode #CodeNewbie #BlackTechTwitter #WomenWhoCode #WomenInTech #javascript #React #JSX #CSS #HTML #OwnYourPursuit #Math4Life',
        media: { type: 'video', src: day172, poster: day172Poster, alt: 'Video of my finished calculator app working through calculations with decimals and negative numbers' },
        reposts: 9,
        likes: 12,
        comments: [
            { hidden: true, person: 1, quoted: true, date: 'Dec 17, 2019', text: '“It’s not broken like Google’s” Google you need to hire this young black female developer' },
        ],
    },
    {
        date: '2019-12-15',
        text: "Day 174: I have 2 weeks off for my program. I'm gonna 1) SLEEP & 2) create my portfolio website w/ React. Thought my biggest hurdle would be including this thread (twitter collection embedding) on the webpage but I got it!🙌🏽👏🏽",
        tags: '#301DaysOfCode #CodeNewbie #BlackTechTwitter #WomenWhoCode #javascript #React #JSX',
        reposts: 2,
        likes: 4,
    },
    {
        date: '2020-01-05',
        text: "Day 195: Remember that HTML/CSS only Twitter clone project from Day 66? Well over my break, I was refactoring code and got a handle on media queries 🙌🏽.\n\nAlso I started a new group project yesterday!",
        tags: '#301DaysOfCode #CodeNewbie #BlackTechTwitter #WomenWhoCode #CSS #HTML',
        media: { type: 'video', src: day195, poster: day195Poster, alt: 'Video of my Twitter clone page rearranging as the browser window is resized' },
        reposts: 4,
        likes: 9,
    },
    {
        date: '2020-01-09',
        text: "Day 199: Was flying through my portion of the project until an hour ago when I encountered a bug. I'm definitely frustrated b/c I know the bug is small but I can't find it 😪so it's time for a TV break!",
        tags: '#301DaysOfCode #React #Express #BlackTechTwitter #CodeNewbie #WomenWhoCode',
        reposts: 1,
        likes: 3,
    },
    {
        date: '2020-01-09',
        text: "Day 199 update: I FOUND IT🙌🏽🙌🏽.  This highlighted text is supposed to be 'req' not 'res'.",
        tags: '#301DaysOfCode #React #Express #CodeNewbie',
        media: { type: 'image', src: day199, alt: 'Photo of my Express code with the text res highlighted where it should say req' },
        reposts: 1,
        likes: 6,
    },
    {
        date: '2020-01-10',
        text: "Day 200:I've completed the #100DaysOfCode challenge twice! 🙌🏽🎉.\n\nThere's still lots to learn (like figuring out which npm to use to make a masonry layout for my pictures in my react app🤔) and I'm ready for it💪🏽",
        tags: '#301DaysOfCode #BlackTechTwitter #WomenWhoCode #CodeNewbie #REACT',
        media: { type: 'video', src: day200, poster: day200Poster, alt: 'Video of my photo sharing app: uploading a picture with a caption and hashtag, then scrolling through posts and comments' },
        reposts: 3,
        likes: 6,
    },
    {
        date: '2020-01-15',
        text: "Day 205: Applied for my first internship opportunity. It was scary yet exciting to push that 'submit your application’ button",
        tags: '#301DaysOfCode #WebDevelopment #SoftwareEngineer #internship #Fullstack #PERN',
        reposts: 1,
        likes: 4,
    },
];

export default posts;
